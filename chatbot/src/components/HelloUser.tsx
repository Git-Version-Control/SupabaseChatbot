import React, { useEffect } from 'react'
import  supabase  from '../lib/supabase';
import { useAuth } from '../context/Auth';

const HelloUser = () => {
  const [message, setMessage] = React.useState<string | null>(null);
    const auth = useAuth();
    if (!auth) {
      throw new Error("SignIn must be used within AuthProvider");
    }
    const { session } = auth;

  const fetchHelloWorld = async () => {
    try {
      const { data, error } = await supabase.functions.invoke('hello-world', {
      body: { name: session?.user?.email || 'Guest' },
      })
      if (error) throw error
      setMessage(data?.message ?? "No message received")
      console.log(data)
    } catch (err) {
      console.error('Error invoking function:', err)
    }
  }

  useEffect(() => {
    fetchHelloWorld();
  }, [])  

  return (
    <div>{message ?? "Loading... Waiting for Hello World data"}</div>
  )
}

export default HelloUser