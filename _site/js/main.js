// Main Javascript file for reverie.studio

$(document).ready(function() {
	
	let gallery_images = []
	let current_index = null
	
	function preload(arrayOfImages) {
	    $(arrayOfImages).each(function(){
	        $('<img />').attr('src', this).appendTo('body').css('display', 'none');
	    });
	}
	
	// A real <img> rather than a background image, so .content shrink-wraps
	// it and the controls stay directly above the picture.
	function set_lightbox(full_source) {
		
		$("#lightbox .content").html($('<img>').attr({ src: full_source, alt: '' }))
	}
	
	$('.menu-toggle').click(function(e) {
		e.preventDefault()
		$('nav ul.main').toggleClass('closed')
		$('a.menu-toggle').toggleClass('hidden')
	})
	
	$('.gallery img').click(function(e) {
		e.preventDefault()
		$('#lightbox').toggleClass('active')
	})
	
	$('.gallery img').click(function(e) {
		
		e.preventDefault()
		
		current_index = parseInt($(this).parents('.image').attr('data-image-num'))
		
		gallery_images = $(this).parents('.gallery').children('.image').map(function() {
			
			return {
				current_source: $(this).find('a').attr('href'),
				next_source: $(this).attr('data-image-next')
			}
		}).get()
				
		//preload(gallery_images.map(x => x.current_source))
		let this_image = gallery_images[current_index]
		set_lightbox(this_image.current_source)
	})
	
	$('#lightbox #controls .next').click(function(e) {
		e.preventDefault()
		current_index = (current_index + 1) % gallery_images.length
		let this_image = gallery_images[current_index]
		set_lightbox(this_image.current_source)
	})
	
	$('#lightbox #controls .prev').click(function(e) {
		e.preventDefault()
		current_index = (current_index - 1) % gallery_images.length
		current_index = current_index == -1 ? gallery_images.length - 1 : current_index
		let this_image = gallery_images[current_index]
		set_lightbox(this_image.current_source)
	})
	
	$('#lightbox .close').click(function(e) {
		e.preventDefault()
		$('#lightbox').toggleClass('active')
		$('#lightbox .content').empty()
	})
	
	// keyboard controls
	window.addEventListener("keydown", function (event) {
		
		// if the lightbox isn't open, leave
		if (!$('#lightbox').hasClass('active')) {
			return
		}
		  
		  if (event.key == 'Esc' || event.key == 'Escape') {
			  event.preventDefault()
			  $('#lightbox').toggleClass('active')
			  $('#lightbox .content').empty()
		  }
		  
		  if (event.key == 'ArrowRight' || event.key == 'Right') {
			  event.preventDefault()
			  current_index = (current_index + 1) % gallery_images.length
			  let this_image = gallery_images[current_index]
			  set_lightbox(this_image.current_source)
		  }
		  
		  if (event.key == 'ArrowLeft' || event.key == 'Left') {
			  event.preventDefault()
			  current_index = (current_index - 1) % gallery_images.length
			  current_index = current_index == -1 ? gallery_images.length - 1 : current_index
			  let this_image = gallery_images[current_index]
			  set_lightbox(this_image.current_source)
		  } 
	})
})