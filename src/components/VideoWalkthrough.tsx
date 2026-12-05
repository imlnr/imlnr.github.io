"use client";

import { useState } from "react";
import { Icon } from "./Icon";

export function VideoWalkthrough({
  url,
  title,
}: {
  url: string;
  title: string;
}) {
  const [playing, setPlaying] = useState(false);
  const parsed = new URL(url);
  const id =
    parsed.hostname === "youtu.be"
      ? parsed.pathname.slice(1)
      : parsed.searchParams.get("v");
  if (!id || !/^[\w-]{11}$/.test(id))
    return (
      <a href={url} target="_blank" rel="noreferrer">
        Watch {title} demo
      </a>
    );
  return (
    <div className="video-walkthrough">
      {playing ? (
        <iframe
          title={`${title} video walkthrough`}
          src={`https://www.youtube-nocookie.com/embed/${id}`}
          allow="fullscreen; picture-in-picture"
          allowFullScreen
        />
      ) : (
        <button type="button" onClick={() => setPlaying(true)}>
          <Icon name="play" size={26} />
          <span>
            Watch {title} in action
            <small>Load the recorded demo from YouTube</small>
          </span>
        </button>
      )}
      <a className="text-link" href={url} target="_blank" rel="noreferrer">
        Open video in a new tab <Icon name="external" size={14} />
      </a>
    </div>
  );
}
