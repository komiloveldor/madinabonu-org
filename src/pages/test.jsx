import React, { useMemo } from 'react'

const test = () => {
    let [name, setName] = useState('')
    
    let memoValue = useMemo(() => {

    }, [name])
    
    let refValue = useRef()

  return (
    <div>
      
    </div>
  )
}

export default test
