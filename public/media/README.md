# Scroll-Scrubbed Hero Video Pipeline

Target asset paths:
- public/media/hero-scroll.mp4
- public/media/hero-scroll-poster.webp

Recommended FFmpeg command for smooth bidirectional scroll scrubbing (frequent keyframes + faststart):

    ffmpeg -i raw-generated-video.mp4 \
      -vf "scale=1920:-2,fps=30" \
      -c:v libx264 -preset slow -crf 20 \
      -pix_fmt yuv420p -g 1 -keyint_min 1 \
      -an -movflags +faststart \
      public/media/hero-scroll.mp4
