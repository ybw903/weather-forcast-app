interface Coords {
  lat: number
  lon: number
}

export const getCurrentCoordinate = (): Promise<Coords> => {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject(new Error('이 브라우저는 위치 정보를 지원하지 않습니다.'))
      return
    }

    const options = {
      enableHighAccuracy: true,
      timeout: 5_000,
      maximumAge: 0
    }

    const handleSuccess = (position: GeolocationPosition) => {
      resolve({
        lat: position.coords.latitude,
        lon: position.coords.longitude
      })
    }

    const handleError = (error: GeolocationPositionError) => {
      switch (error.code) {
        case error.PERMISSION_DENIED:
        case error.POSITION_UNAVAILABLE:
        case error.TIMEOUT:
          reject(error)
          break
        default:
          reject(new Error('알 수 없는 에러가 발생했습니다.'))
          break
      }
    }

    navigator.geolocation.getCurrentPosition(handleSuccess, handleError, options)
  })
}

export const isGeolocationPositionError = (error: unknown): error is GeolocationPositionError => {
  if (!error) return false
  return error instanceof GeolocationPositionError
}
