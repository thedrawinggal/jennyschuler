 <?php if( have_rows('flexible_content') ): ?>
   <?php while ( have_rows('flexible_content') ) : the_row();?>

     <?php if (get_row_layout() == 'text'):?>
       <div class="single-reveal">
         <?php echo get_sub_field('text'); ?>
       </div>

     <?php elseif (get_row_layout() == 'video'):?>
       <?php $video = get_sub_field('video'); ?>
       <div class="video-embed single-reveal">
         <?php echo $video; ?>
       </div>

     <?php elseif (get_row_layout() == 'single_image'):?>
       <?php
       $single_image = get_sub_field('single_image');
       $desktop_image = $single_image['desktop_image'];
       $tablet_image = $single_image['tablet_image'];
     	 $mobile_image = $single_image['mobile_image'];
       ?>
       <div
           id="image"
           class="image single-reveal"
           data-desktop-url="<?php echo $desktop_image ?>"
           data-tablet-url="<?php echo $tablet_image ?>"
           data-mobile-url="<?php echo $mobile_image ?>"
       >
           <img src="<?php echo $desktop_image ?>" />
       </div>

     <?php elseif (get_row_layout() == 'gallery'):?>
       <?php get_template_part('components/common-components/gallery-flexible-content'); ?>

     <?php elseif (get_row_layout() == 'playlist'):?>
       <div class="single-reveal ai-player-wrapper">
         <?php
         $playlist = get_sub_field('playlist');
         echo do_shortcode('[ai_playlist id="'.$playlist.'"]');
         ?>
       </div>

     <?php elseif (get_row_layout() == 'button_repeater'):?>
       <div class="single-reveal">
         <?php get_template_part('components/common-components/button-repeater'); ?>
       </div>

    <?php elseif (get_row_layout() == 'html'):?>
       <div class="single-reveal">
         <?php echo get_sub_field('html'); ?>
       </div>

     <?php endif ?>

   <?php endwhile; ?>
 <?php endif; ?>
