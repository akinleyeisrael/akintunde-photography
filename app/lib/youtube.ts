// Server-side helper for pulling a channel's uploads from the YouTube Data API v3.
// Requires two env vars: YOUTUBE_API_KEY and YOUTUBE_CHANNEL_ID.
// Get an API key at https://console.cloud.google.com/apis/credentials (enable "YouTube Data API v3").
// Find your channel ID at https://www.youtube.com/account_advanced.

export type YoutubeVideo = {
    id: string;
    title: string;
    description: string;
    publishedAt: string;
    thumbnail: string;
    duration: string; // e.g. "12:34"
  };
  
  const API_BASE = "https://www.googleapis.com/youtube/v3";
  
  // Converts ISO 8601 duration (PT12M34S) to "12:34"
  function formatDuration(iso: string): string {
    const match = iso.match(/PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?/);
    if (!match) return "0:00";
    const hours = parseInt(match[1] || "0", 10);
    const minutes = parseInt(match[2] || "0", 10);
    const seconds = parseInt(match[3] || "0", 10);
    const pad = (n: number) => n.toString().padStart(2, "0");
    return hours > 0
      ? `${hours}:${pad(minutes)}:${pad(seconds)}`
      : `${minutes}:${pad(seconds)}`;
  }
  
  /**
   * Fetches every public video uploaded to a channel, newest first.
   * Cached for 1 hour (revalidate) so new uploads appear without a redeploy.
   */
  export async function getChannelVideos(): Promise<YoutubeVideo[]> {
    const apiKey = process.env.YOUTUBE_API_KEY;
    const channelId = process.env.YOUTUBE_CHANNEL_ID;
  
    if (!apiKey || !channelId) {
      throw new Error(
        "Missing YOUTUBE_API_KEY or YOUTUBE_CHANNEL_ID environment variables."
      );
    }
  
    // 1. Resolve the channel's "uploads" playlist id.
    const channelRes = await fetch(
      `${API_BASE}/channels?part=contentDetails&id=${channelId}&key=${apiKey}`,
      { next: { revalidate: 3600 } }
    );
    if (!channelRes.ok) {
      throw new Error(`Failed to load channel (${channelRes.status})`);
    }
    const channelData = await channelRes.json();
    const uploadsPlaylistId =
      channelData.items?.[0]?.contentDetails?.relatedPlaylists?.uploads;
  
    if (!uploadsPlaylistId) {
      throw new Error("Could not resolve uploads playlist for this channel.");
    }
  
    // 2. Page through the uploads playlist (max 50 per request).
    const videoIds: string[] = [];
    const playlistItems: Array<{
      id: string;
      title: string;
      description: string;
      publishedAt: string;
      thumbnail: string;
    }> = [];
  
    let pageToken = "";
    do {
      const playlistRes = await fetch(
        `${API_BASE}/playlistItems?part=snippet&maxResults=50&playlistId=${uploadsPlaylistId}&key=${apiKey}${
          pageToken ? `&pageToken=${pageToken}` : ""
        }`,
        { next: { revalidate: 3600 } }
      );
      if (!playlistRes.ok) {
        throw new Error(`Failed to load uploads (${playlistRes.status})`);
      }
      const playlistData = await playlistRes.json();
  
      for (const item of playlistData.items ?? []) {
        const videoId = item.snippet?.resourceId?.videoId;
        if (!videoId) continue;
        videoIds.push(videoId);
        playlistItems.push({
          id: videoId,
          title: item.snippet.title,
          description: item.snippet.description,
          publishedAt: item.snippet.publishedAt,
          thumbnail:
            item.snippet.thumbnails?.maxres?.url ??
            item.snippet.thumbnails?.high?.url ??
            item.snippet.thumbnails?.default?.url,
        });
      }
      pageToken = playlistData.nextPageToken ?? "";
    } while (pageToken);
  
    // 3. Fetch durations in batches of 50 (videos.list limit).
    const durations = new Map<string, string>();
    for (let i = 0; i < videoIds.length; i += 50) {
      const batch = videoIds.slice(i, i + 50);
      const videosRes = await fetch(
        `${API_BASE}/videos?part=contentDetails&id=${batch.join(",")}&key=${apiKey}`,
        { next: { revalidate: 3600 } }
      );
      if (!videosRes.ok) continue;
      const videosData = await videosRes.json();
      for (const item of videosData.items ?? []) {
        durations.set(item.id, formatDuration(item.contentDetails.duration));
      }
    }
  
    return playlistItems
      .map((item) => ({
        ...item,
        duration: durations.get(item.id) ?? "",
      }))
      .sort(
        (a, b) =>
          new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
      );
  }
  