import React from 'react'

export const TotalDisplay = ({ items }) => {
  const total = 0 ;

  for (const it of items){
    total += it.quantity ;
  }

  return (
    <h3>{total}</h3>
  )
}
