import React from 'react'
import WorkCard from "../components/WorkCard"
const works = [
  { id: 1, title: "FlowAI 랜딩 페이지", category: "Landing", year: 2026 },
  { id: 2, title: "ATMOS 날씨 앱", category: "Web App", year: 2026 },
  { id: 3, title: "셀렉트샵 브랜드 사이트", category: "Commerce", year: 2026 },
  { id: 4, title: "카페 브랜딩 페이지", category: "Branding", year: 2025 },
];
const WorkCard = () => {
  return (
    <article className='work-card'>
      <span>{category}</span>
      <h3>{title}</h3>
      <p>{year}</p>
    </article>
  )
}

export default WorkCard