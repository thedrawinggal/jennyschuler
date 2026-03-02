<div class="entry-summary">
  <?php if ( has_post_thumbnail() ) : ?>
    <a href="<?php the_permalink(); ?>" title="<?php the_title_attribute(); ?>"><?php the_post_thumbnail(); ?></a>
  <?php endif; ?>
  <div style="margin-bottom:30px">
    <span class="entry-date"><?php the_time( get_option( 'date_format' ) ); ?></span>
    <h2 class="entry-title">
      <a href="<?php the_permalink(); ?>"><?php the_title(); ?></a>
    </h2>
    <?php echo get_field('summary'); ?>
    <br><a href="<?php the_permalink(); ?>"><button class="entry-button sm">Read More ></button></a>
  </div>
</div>
