<?php
/* Template Name: Two Column */

	$hero_image = get_field('hero_image');
  $desktop_image = $hero_image['desktop_image'];
  $tablet_image = $hero_image['tablet_image'];
	$mobile_image = $hero_image['mobile_image'];

?>

<?php get_header(); ?>

<div id="content" class="about page-top-padding">

	<!-- TWO COLUMN -->
	<div class="container bio padded">
		<div class="columns">
      <div class="column col-100 single-reveal">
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
			<div class="column overlay col-50">
				<div class="bordered">
					<?php if( have_rows('column_1') ): ?>
				    <?php while ( have_rows('column_1') ) : the_row();?>
							<h4><?php echo get_sub_field('section_title'); ?></h4>
							<?php get_template_part('components/common-components/flexible-content'); ?>
						<?php endwhile; ?>
					<?php endif; ?>
				</div>
			</div>
			<div class="column overlay col-50">
				<div class="bordered">
					<?php if( have_rows('column_2') ): ?>
				    <?php while ( have_rows('column_2') ) : the_row();?>
							<h4><?php echo get_sub_field('section_title'); ?></h4>
							<?php get_template_part('components/common-components/flexible-content'); ?>
						<?php endwhile; ?>
					<?php endif; ?>
				</div>
			</div>
		</div>
	</div>

	<?php get_template_part('components/common-components/acclaim'); ?>

</div>

<?php get_footer(); ?>
