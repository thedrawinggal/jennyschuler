

<?php
/* Template Name: Baby */

	$hero_image = get_field('hero_image');
	$desktop_image = $hero_image['desktop_image'];
	$tablet_image = $hero_image['tablet_image'];
	$mobile_image = $hero_image['mobile_image'];

?>

<!DOCTYPE html>
<html <?php language_attributes(); ?> style="height: 100%;">
	<head>
		<meta charset="<?php bloginfo( 'charset' ); ?>" />
		<meta name="viewport" content="width=device-width" />
		 <script type="text/javascript">
			var getTemplateDirectoryURI = "<?php echo get_template_directory_uri(); ?>";
		</script>
		<script src="<?php echo get_template_directory_uri() ?>/dist/js/bundle.js" type="module"></script>
		<link rel="manifest" href="<?php echo get_template_directory_uri(); ?>/dist/favicon/manifest.json">
		<link rel="apple-touch-icon" sizes="180x180" href="<?php echo get_template_directory_uri(); ?>/dist/favicon/apple-touch-icon.png">
		<link rel="icon" type="image/png" sizes="32x32" href="<?php echo get_template_directory_uri(); ?>/dist/favicon/favicon-32x32.png">
		<link rel="icon" type="image/png" sizes="16x16" href="<?php echo get_template_directory_uri(); ?>/dist/favicon/favicon-16x16.png">
		<link rel="manifest" href="<?php echo get_template_directory_uri(); ?>/dist/favicon/site.webmanifest">
		<link rel="mask-icon" href="<?php echo get_template_directory_uri(); ?>/dist/favicon/safari-pinned-tab.svg" color="#5bbad5">
		<meta name="msapplication-TileColor" content="#B4D8F3">
		<meta name="theme-color" content="#B4D8F3">
		<?php wp_head(); ?>
		<!-- Global site tag (gtag.js) - Google Analytics -->
		<script async src="https://www.googletagmanager.com/gtag/js?id=G-5Y7JN154GH"></script>
		<script>
		  window.dataLayer = window.dataLayer || [];
		  function gtag(){dataLayer.push(arguments);}
		  gtag('js', new Date());

		  gtag('config', 'G-5Y7JN154GH');
		</script>
	</head>
	
	<body <?php body_class(); ?>>
		<div id="wrapper" class="hfeed body-bg" style="background-image: url(<?php bloginfo('template_url'); ?>/dist/images/bg-circle-baby.svg);">

			<div id="body">
				<div id="content" class="page-top-padding">

					<div class="container">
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
						</div>
					</div>

					<!-- ONE COLUMN -->
					<div class="container padded">
						<div class="columns">
							<div class="column overlay col-80" style="margin-bottom: 160px;">
								<div class="bordered">
									<?php if( have_rows('column') ): ?>
								    <?php while ( have_rows('column') ) : the_row();?>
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
			</div>

                

          </div>
        <?php wp_footer(); ?>
    </body>
</html>
