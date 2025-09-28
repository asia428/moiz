import React from 'react'

const page = () => {
  return (
    <div>
      <figure className="md:banner bg-white-400 rounded-xl p-8 md:p-0 dark:bg-white-400">
  <img className="w-24 h-24 md:w-48 md:h-auto md:rounded-yes rounded-full mx-auto" src="/ass.jpg" alt="" width="384" height="512"/>
  <div className="pt-6 md:p-8 text-center md:text-left space-y-4">
    <blockquote>
      <p className="text-lg font-medium">
        “Tailwind CSS is the only framework that I've seen scale
        on large teams. It’s easy to customize, adapts to any design,
        and the build size is tiny.”
      </p>
    </blockquote>
    <figcaption className="font-medium">
      <div className="text-red-900 dark:text-red-800">
        asia
      </div>
      <div className="text-blue-700 dark:text-blue-500">
        Staff Engineer, asia
      </div>
    </figcaption>
  </div>
</figure>
    </div>
  )
}

export default page
