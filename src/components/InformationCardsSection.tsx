import React from 'react'
import InformationCard from './InformationCard'
import { useTranslation } from 'react-i18next'

interface InformationCardsSectionProps {
  handleCardClick: (id: string) => void
}

const InformationCardsSection: React.FC<InformationCardsSectionProps> = ({
  handleCardClick,
}) => {

  const { t } = useTranslation()

  return (
    <div className="grid w-full grid-cols-1 gap-4">
      <InformationCard
        title={t('cards.gettingDirections.title')}
        description={t('cards.gettingDirections.description')}
        iconSrc="/directions-icon.png"
        onClick={() => handleCardClick('Getting directions')}
      />
      <InformationCard
        title={t('cards.basicInteraction.title')}
        description={t('cards.basicInteraction.description')}
        iconSrc="/interaction-icon.png"
        onClick={() => handleCardClick('Basic interaction')}
      />
      <InformationCard
        title={t('cards.foodAndDrinks.title')}
        description={t('cards.foodAndDrinks.description')}
        iconSrc="/food-icon.png"
        onClick={() => handleCardClick('Food and drinks')}
      />
    </div>
  )
}

export default InformationCardsSection
