<?php get_header(); ?>

  <div id="content" class="blog-entry container">

  		<div class="columns">
          <div class="column col-90">
            <a href="<?php echo get_permalink( get_option( 'page_for_posts' ) ); ?>"><button>< Blog</button></a>
          </div>
          <div class="blog-title column col-90">
    				<h1 class=""><?php the_title(); ?> <span class="edit-link"><?php edit_post_link(); ?></span></h1>
            <span class="entry-date"><?php the_time( get_option( 'date_format' ) ); ?></span>
            <span class="cat-links"><?php esc_html_e( 'Categories: ', 'cltv8' ); ?><?php the_category( ', ' ); ?></span>
            <span class="tag-links"><?php the_tags(); ?></span>
          </div>

  				 <?php if( have_rows('content') ): ?>
  				   <?php while ( have_rows('content') ) : the_row();?>

  							<?php if( get_row_layout() == 'text' ): ?>
  								<div class="column col-90">
  								 	<?php echo the_sub_field('text'); ?>
  							 	</div>

  			        <?php elseif( get_row_layout() == 'video' ): ?>
  								<div class="column col-75">
  									<div class="video-embed">
  											<?php $iframe = get_sub_field('video');
  											echo $iframe; ?>
  									</div>
  								</div>

  							<?php elseif( get_row_layout() == 'single_image' ): ?>
  								<?php
  									$hero_image = get_sub_field('single_image');
  									$desktop_image = $hero_image['desktop_image'];
  									$tablet_image = $hero_image['tablet_image'];
  									$mobile_image = $hero_image['mobile_image']; ?>
  									<div class="column col-90">
  										<div
  												id="image"
  												class="image single-reveal"
  												data-desktop-url="<?php echo $desktop_image ?>"
  												data-tablet-url="<?php echo $tablet_image ?>"
  												data-mobile-url="<?php echo $mobile_image ?>"
  										>
  												<img src="<?php echo $desktop_image ?>" />
  										</div>
  									</div>

  								<?php elseif( get_row_layout() == 'gallery' ): ?>
  									<div class="column col-90">
  										<div class="media-photos">
  											<?php get_template_part('components/common-components/gallery-flexible-content'); ?>
  										</div>
  									</div>


  			        <?php endif; ?>

  					 <?php endwhile; ?>
  		    <?php endif; ?>

  			</div>



  </div>

<?php get_footer(); ?>
