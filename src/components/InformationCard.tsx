import React from 'react'

interface InformationCardProps {
  title: string
  description: string
  iconSrc: string
  onClick?: () => void
}

const InformationCard: React.FC<InformationCardProps> = ({
  title,
  description,
  iconSrc,
  onClick,
}) => {
  return (
    <div
      className="flex cursor-pointer items-center rounded-b-2xl rounded-t-2xl bg-gray-200 p-4 shadow-md dark:bg-white/10"
      onClick={onClick}
    >
      <img src={iconSrc} alt={`${title} Icon`} className="h-13 w-13 mr-4" />
      <div>
        <h3 className="text-3xl font-bold">{title}</h3>
        <p>{description}</p>
      </div>
    </div>
  )
}

export default InformationCard
