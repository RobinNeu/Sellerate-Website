import { useState, useMemo } from 'react'

export const useTerminKalkulator = () => {
  const [clv, setClv] = useState(75000)
  const [margin, setMargin] = useState(40)
  const [meetingToOffer, setMeetingToOffer] = useState(30)
  const [offerToCustomer, setOfferToCustomer] = useState(20)

  // Multipliers (toggles)
  const [plusTenMeetings, setPlusTenMeetings] = useState(false)
  const [plusTenWinRate, setPlusTenWinRate] = useState(false)
  const [plusTenMargin, setPlusTenMargin] = useState(false)

  const results = useMemo(() => {
    const profitPerDeal = clv * (margin / 100)
    const conversion = (meetingToOffer / 100) * (offerToCustomer / 100)
    
    // Meetings needed for 1 deal
    const meetingsNeeded = conversion > 0 ? Math.ceil(1 / conversion) : 0
    
    // Base max cost
    let maxCost = meetingsNeeded > 0 ? profitPerDeal / meetingsNeeded : 0

    // Apply 10% multipliers (simulating efficiency gains)
    if (plusTenMeetings) maxCost *= 1.1
    if (plusTenWinRate) maxCost *= 1.1
    if (plusTenMargin) maxCost *= 1.1

    return {
      profitPerDeal,
      meetingsNeeded,
      maxCost: Math.round(maxCost),
      conversion: (conversion * 100).toFixed(1)
    }
  }, [clv, margin, meetingToOffer, offerToCustomer, plusTenMeetings, plusTenWinRate, plusTenMargin])

  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat('de-DE', {
      style: 'currency',
      currency: 'EUR',
      maximumFractionDigits: 0
    }).format(val)
  }

  return {
    clv, setClv,
    margin, setMargin,
    meetingToOffer, setMeetingToOffer,
    offerToCustomer, setOfferToCustomer,
    plusTenMeetings, setPlusTenMeetings,
    plusTenWinRate, setPlusTenWinRate,
    plusTenMargin, setPlusTenMargin,
    results,
    formatCurrency
  }
}
