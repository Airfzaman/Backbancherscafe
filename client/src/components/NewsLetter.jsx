const NewsLetter = () => {
    
    return (
        <div className="flex flex-col items-center justify-center text-center mt-24 pb-16 px-6">

            {/* Title */}
            <h1 className="md:text-4xl text-2xl font-semibold text-white">
                Stay Updated with Backbenchers Cafe 🍽️
            </h1>

            {/* Subtitle */}
            <p className="md:text-lg text-gray-400 mt-3 pb-8 max-w-xl">
                Get exclusive offers, new menu updates, and special discounts 
                delivered straight to your inbox.
            </p>

            {/* Form */}
            <form className="flex items-center max-w-2xl w-full h-12 md:h-14 bg-gray-900 border border-gray-700 rounded-full overflow-hidden shadow-lg">

                {/* Input */}
                <input
                    className="flex-1 h-full bg-transparent outline-none px-5 text-gray-200 placeholder-gray-500"
                    type="email"
                    placeholder="Enter your email"
                    required
                />

                {/* Button */}
                <button 
                    type="submit" 
                    className="h-full px-6 md:px-10 bg-green-600 hover:bg-green-700 text-white font-medium transition-all"
                >
                    Subscribe
                </button>
            </form>

        </div>
    )
}

export default NewsLetter