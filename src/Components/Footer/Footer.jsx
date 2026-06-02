import React from 'react'

export default function Footer() {
return (
<footer className='bg-black'>
    <div className='container mx-auto text-white  pt-60 mt-60 pb-20'>
        <img className='mx-auto my-5' src="assets/logo-footer.png" alt="" />
        <div className='flex '>
            <div className='flex-1'>
                <h6 className='text-white font-bold'>About Us</h6>
                <p className='text-gray-400 w-70'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Necessitatibus, suscipit voluptatibus. Qui totam iste animi soluta culpa dolorem dignissimos accusantium.</p>
            </div>
            <div className='flex-1'>
                <h6 className='text-white font-bold'>Quick Links</h6>
                <ul className='text-gray-400'>
                    <li>Home</li>
                    <li>Services</li>
                    <li>About</li>
                    <li>Contact</li>
                </ul>
            </div>
            <div className='flex-1 space-y-3'>
                <h6 className='text-white font-bold'>Subscribe</h6>
                <p className='text-gray-400'>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Praesentium, alias.</p>
                <div className='flex gap-4'>
                    <input className='bg-white' type="text" />
                    <button>Subscribe</button>
                </div>

            </div>
        </div>
    </div>
</footer>
)
}
