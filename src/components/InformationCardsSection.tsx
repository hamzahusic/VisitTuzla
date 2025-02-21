import React from 'react'
import InformationCard from './InformationCard'

interface InformationCardsSectionProps {
  handleCardClick: (id: string) => void
}

const InformationCardsSection: React.FC<InformationCardsSectionProps> = ({
  handleCardClick,
}) => {
  return (
    <div className="grid w-full grid-cols-1 gap-4">
      <InformationCard
        title="Getting directions"
        description="Learn how to navigate Tuzla with ease using public transport, walking routes, and local tips for finding your way around the city."
        iconSrc="/directions-icon.png"
        onClick={() => handleCardClick('Getting directions')}
      />
      <InformationCard
        title="Basic interaction"
        description="Master essential Bosnian phrases and cultural etiquette to communicate effectively with locals during your visit."
        iconSrc="/interaction-icon.png"
        onClick={() => handleCardClick('Basic interaction')}
      />
      <InformationCard
        title="Food and drinks"
        description="Discover traditional Bosnian cuisine, popular local dishes, and must-visit spots to enjoy authentic flavors in Tuzla."
        iconSrc="/food-icon.png"
        onClick={() => handleCardClick('Food and drinks')}
      />
    </div>
  )
}

export default InformationCardsSection
