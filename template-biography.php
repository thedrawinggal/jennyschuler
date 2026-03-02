<?php
/* Template Name: Biography */

	$hero_image = get_field('hero_image');
	$desktop_image = $hero_image['desktop_image'];
	$tablet_image = $hero_image['tablet_image'];
	$mobile_image = $hero_image['mobile_image'];
	$bio = get_field('bio');
	$bio_short = get_field('bio_short');
	$materials = get_field('materials');
	$materials_headshot = $materials['headshot'];
	$materials_resume = $materials['resume'];
	$materials_press_kit = $materials['press_kit'];

?>

<?php get_header(); ?>

<div id="content" class="biography page-top-padding">

	<!-- BIO -->
	<div class="container bio padded">
		<div class="columns children-reveal">
      <div class="column col-95 children-reveal-child <?php if($materials_headshot || $materials_press_kit): ?>right-align<?php endif; ?>">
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

			<?php if($materials_headshot || $materials_press_kit): ?>
			<div class="column margin-bottom col-25 children-reveal-child download-materials">
				<div class="title">
					<h3>Press Materials</h3>
				</div>
				<div class="buttons">
					<?php if($materials_headshot): ?>
						<a href="<?php echo $materials_headshot; ?>" target="_blank">
							<button>Headshot</button>
						</a>
					<?php endif; ?>
					<?php if($materials_resume): ?>
						<a href="<?php echo $materials_resume; ?>" target="_blank">
							<button>Resume</button>
						</a>
					<?php endif; ?>
					<?php if($materials_press_kit): ?>
						<a href="<?php echo $materials_press_kit; ?>" target="_blank">
							<button>Press Kit</button>
						</a>
					<?php endif; ?>
				</div>
			</div>
			<?php endif; ?>

			<div class="column overlay margin-bottom col-75 children-reveal-child">
				<div class="bordered">
					<h2>Biography</h2>
					<?php echo $bio; ?>
				</div>
			</div>

		</div>
	</div>

</div>

<?php get_footer(); ?>
