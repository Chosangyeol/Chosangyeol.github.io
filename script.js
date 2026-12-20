// YouTube 영상: data-youtube 속성에 영상 ID를 넣으면 썸네일이 보이고,
// 클릭할 때만 영상을 불러옵니다. ID가 비어 있으면 '영상 준비 중'으로 표시합니다.
// 예) https://youtu.be/AbCdEfGhIjk  →  data-youtube="AbCdEfGhIjk"
document.querySelectorAll('.video[data-youtube]').forEach((box) => {
  const id = (box.dataset.youtube || '').trim();
  const title = box.dataset.title || '플레이 영상';

  if (!id) {
    // 대표 이미지(data-poster)가 있으면 이미지를 보여 주고, 없으면 빈 칸으로 둡니다
    if (box.dataset.poster) {
      box.style.backgroundImage = `url("${box.dataset.poster}")`;
      box.innerHTML = `<span class="label">${title} · 준비 중</span>`;
    } else {
      box.classList.add('empty');
      box.innerHTML = `<p><b>${title}</b>영상 준비 중입니다</p>`;
    }
    return;
  }

  box.style.backgroundImage = `url("https://i.ytimg.com/vi/${id}/hqdefault.jpg")`;
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.setAttribute('aria-label', `${title} 재생`);
  btn.innerHTML = `<span class="play"></span><span class="label">▶ ${title}</span>`;
  btn.addEventListener('click', () => {
    const iframe = document.createElement('iframe');
    iframe.src = `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`;
    iframe.title = title;
    iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture';
    iframe.allowFullscreen = true;
    box.replaceChildren(iframe);
  });
  box.appendChild(btn);
});
