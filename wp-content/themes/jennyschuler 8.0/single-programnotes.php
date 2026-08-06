<?php
/* Template Name: Program Note */
?>

<?php get_header(); ?>

<?php
$composer = get_field('composer');
$composition = get_field('composition');

$details = get_field('details');
$birth_date = $details['birth_date'];
$birth_location = $details['birth_location'];
$death_date = $details['death_date'];
$death_location = $details['death_location'];
$creation_date = $details['creation_date'];
$published_date = $details['published_date'];
$publisher = $details['publisher'];
$premier_date = $details['premier_date'];
$premier_location = $details['premier_location'];
$total_length = $details['total_length'];

$program_note = get_field('program_note');
$note = $program_note['note'];
$note_publish_date = $program_note['note_publish_date'];
$performed_by = $program_note['performed_by'];
?>

<div id="content" class="program-note">

	<div class="container padded">
		<div class="columns">

			<div class="column col-30">
				<div class="program-content-left children-reveal">

					<div class="back-link single-reveal">
						<div class="link">
							<h5>
								<a href="<?php echo get_template_directory_uri(); ?>/media/program-notes">< Program Notes</a>
							</h5>
						</div>
					</div>

					<div class="details children-reveal-child">
						<?php if( $birth_date ): ?>
							<div class="birth">
								<h5>Born</h5>
								<h6>
									<?php echo $birth_date; ?><?php if( $birth_location ): echo ", "; echo $birth_location; endif; ?>
								</h6>
							</div>
						<?php endif; ?>
						<?php if( $death_date ): ?>
							<div class="death children-reveal-child">
								<h5>Died</h5>
								<h6>
									<?php echo $death_date; ?><?php if( $death_location ): echo ", "; echo $death_location; endif; ?>
								</h6>
							</div>
						<?php endif; ?>
						<?php if( $creation_date ): ?>
							<div class="composed children-reveal-child">
								<h5>Composed</h5>
								<h6><?php echo $creation_date; ?></h6>
							</div>
						<?php endif; ?>
						<?php if( $published_date ): ?>
							<div class="published children-reveal-child">
								<h5>Published</h5>
								<h6>
									<?php echo $published_date; ?><?php if( $publisher ): echo ", "; echo $publisher; endif; ?>
								</h6>
							</div>
						<?php endif; ?>
						<?php if( $premier_date ): ?>
							<div class="premiered children-reveal-child">
								<h5>Premiered</h5>
								<h6>
									<?php echo $premier_date; ?><?php if( $premier_location ): echo ", "; echo $premier_location; endif; ?>
								</h6>
							</div>
						<?php endif; ?>
						<?php if( $total_length ): ?>
							<div class="length children-reveal-child">
								<h5>Length</h5>
								<h6><?php echo $total_length; ?></h6>
							</div>
						<?php endif; ?>
					</div>

				</div>
			</div>

			<div class="column col-70">
				<div class="program-content-right">

					<div class="back-link">
						<div class="link">
							<h5>
								<a href="<?php echo get_template_directory_uri(); ?>/media/program-notes">< Program Notes</a>
							</h5>
						</div>
					</div>

					<h3 class="project-title single-reveal">
						<?php echo $composer; ?>
					</h3>
					<h1 class="project-title single-reveal">
						<?php echo $composition; ?>
					</h1>


					<div class="details single-reveal">
						<?php if( $birth_date ): ?>
							<div class="birth">
								<h5>Born</h5>
								<h6>
									<?php echo $birth_date; ?><?php if( $birth_location ): echo ", "; echo $birth_location; endif; ?>
								</h6>
							</div>
						<?php endif; ?>
						<?php if( $death_date ): ?>
							<div class="death">
								<h5>Died</h5>
								<h6>
									<?php echo $death_date; ?><?php if( $death_location ): echo ", "; echo $death_location; endif; ?>
								</h6>
							</div>
						<?php endif; ?>
						<?php if( $creation_date ): ?>
							<div class="composed">
								<h5>Composed</h5>
								<h6><?php echo $creation_date; ?></h6>
							</div>
						<?php endif; ?>
						<?php if( $premier_date ): ?>
							<div class="premiered">
								<h5>Premiered</h5>
								<h6>
									<?php echo $premier_date; ?><?php if( $premier_location ): echo ", "; echo $premier_location; endif; ?>
								</h6>
							</div>
						<?php endif; ?>
						<?php if( $total_length ): ?>
							<div class="length">
								<h5>Length</h5>
								<h6><?php echo $total_length; ?></h6>
							</div>
						<?php endif; ?>
					</div>

					<div class="note single-reveal">
						<?php echo $note; ?>
					</div>

					<div class="copyright single-reveal">
						© Mark Bilyeu <br>
						First published: <?php echo $note_publish_date; ?><br>
						<?php echo $performed_by; ?>
					</div>

				</div>
			</div>

		</div>
	</div>

</div>


<?php get_footer(); ?>
