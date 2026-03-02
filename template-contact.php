<?php
/* Template Name: Contact */

	$hero_image = get_field('hero_image');
	$desktop_image = $hero_image['desktop_image'];
	$tablet_image = $hero_image['tablet_image'];
	$mobile_image = $hero_image['mobile_image'];
	$direct_email = get_field('direct_email');

?>

<?php get_header(); ?>
<div id="content" class="contact">
	<div class="container padded">
	<h1 class="page-title center">Contact</h1>

		<div class="contact-image">
			<div
					id="image"
					class="image single-reveal"
					data-desktop-url="<?php echo $desktop_image ?>"
					data-tablet-url="<?php echo $tablet_image ?>"
					data-mobile-url="<?php echo $mobile_image ?>"
			>
					<img src="<?php echo $desktop_image ?>" />
			</div>
			<div class="contact-info">
				<div class="intro">
					<h5>Contact Jenny Directly</h5>
				</div>
				<div class="email">
					<a href="mailto:<?php echo $direct_email; ?>"><?php echo $direct_email; ?></a>
				</div>
			</div>
		</div>
	</div>
</div>

<?php get_footer(); ?>
