import { useState, useEffect } from "react";

export default function useIsNotPhone(breakpoint = 768) {
    const [isNotPhone, setIsNotPhone] = useState(
        () => typeof window !== 'undefined' && window.innerWidth >= breakpoint
    )

    useEffect(() => {
        const mediaQuery = window.matchMedia(`(min-width: ${breakpoint}px)`)

        const handleChange = (e: MediaQueryListEvent) => setIsNotPhone(e.matches)
        setIsNotPhone(mediaQuery.matches)

        mediaQuery.addEventListener('change', handleChange)

        return () => mediaQuery.removeEventListener('change', handleChange)
    }, [breakpoint])

    return isNotPhone
}