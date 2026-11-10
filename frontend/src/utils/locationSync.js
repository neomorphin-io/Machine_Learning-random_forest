import { DEFAULT_OPTIONS } from '../constants/academicDefaults'

export function getLocationMappings(options) {
  return {
    countryCities: options?.country_cities || DEFAULT_OPTIONS.country_cities || {},
    universityCountry: options?.university_country || DEFAULT_OPTIONS.university_country || {}
  }
}

export function getCitiesForCountry(country, options) {
  const { countryCities } = getLocationMappings(options)
  const mapped = countryCities[country]
  if (Array.isArray(mapped) && mapped.length > 0) {
    return mapped
  }
  return options?.cities || DEFAULT_OPTIONS.cities
}

export function getUniversitiesForCountry(country, options) {
  const { universityCountry } = getLocationMappings(options)
  const allUniversities = options?.universities || DEFAULT_OPTIONS.universities
  const matched = allUniversities.filter((univ) => universityCountry[univ] === country)
  return matched.length > 0 ? matched : allUniversities
}

export function pickPreferredCity(university, validCities, currentCity = '') {
  if (!Array.isArray(validCities) || validCities.length === 0) {
    return currentCity || 'Stanford'
  }
  const univLower = (university || '').toLowerCase()
  const matchedCity = validCities.find((city) => univLower.includes(city.toLowerCase()))
  if (matchedCity) {
    return matchedCity
  }
  if (currentCity && validCities.includes(currentCity)) {
    return currentCity
  }
  return validCities[0]
}

export function syncFormSelection(prevForm, fieldName, value, options) {
  const { universityCountry } = getLocationMappings(options)
  const next = {
    ...prevForm,
    [fieldName]: value
  }

  if (fieldName === 'University') {
    const mappedCountry = universityCountry[value]
    if (mappedCountry) {
      next.Country = mappedCountry
      const validCities = getCitiesForCountry(mappedCountry, options)
      next.City = pickPreferredCity(value, validCities, prevForm.City)
    }
  } else if (fieldName === 'Country') {
    next.Country = value
    const validCities = getCitiesForCountry(value, options)
    if (!validCities.includes(prevForm.City)) {
      next.City = validCities[0] || prevForm.City
    }
    const currentUnivCountry = universityCountry[prevForm.University]
    if (currentUnivCountry && currentUnivCountry !== value) {
      const validUnivs = getUniversitiesForCountry(value, options)
      next.University = validUnivs[0] || prevForm.University
      next.City = pickPreferredCity(next.University, validCities, '')
    }
  }

  return next
}

export function syncProfileRecord(profile, options) {
  const { universityCountry } = getLocationMappings(options)
  const university = profile.University || profile.university || 'Stanford University'
  const mappedCountry = universityCountry[university]
  const rawCountry = profile.Country || profile.country
  const country = mappedCountry || rawCountry || 'United States'
  const validCities = getCitiesForCountry(country, options)
  const rawCity = profile.City || profile.city
  const city = rawCity && validCities.includes(rawCity)
    ? rawCity
    : pickPreferredCity(university, validCities, '')

  return {
    Department: profile.Department || profile.department || 'Computer Science',
    University: university,
    Degree_Level: profile['Degree Level'] || profile.degree || 'BS',
    Country: country,
    City: city,
    Semester: profile.Semester || profile.semester || '4th',
    Section: profile.Section || 'A',
    No_of_Pending_Courses: profile['No. of Pending Courses'] ?? profile.pending_count ?? 0
  }
}

export function createRandomSyncedLocation(options) {
  const { universityCountry } = getLocationMappings(options)
  const universities = options?.universities || DEFAULT_OPTIONS.universities
  const countries = options?.countries || DEFAULT_OPTIONS.countries
  const university = universities[Math.floor(Math.random() * universities.length)]
  const country = universityCountry[university] || countries[Math.floor(Math.random() * countries.length)]
  const validCities = getCitiesForCountry(country, options)
  const city = validCities[Math.floor(Math.random() * validCities.length)]
  return {
    University: university,
    Country: country,
    City: city
  }
}

