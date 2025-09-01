<?php
/**
 * Template for displaying search forms in soulpancake
 *
 * @package WordPress
 * @subpackage soulpancake
 * @since 1.0
 * @version 1.0
 */
?>

<div class="search-overlay">
	<div class="inner">
		<a href="javascript:;" class="close"></a>
	</div>

	<div class="search-overlay__form-wrapper">
		<div class="inner">
			<form role="search" method="get" class="search-form" action="<?php echo esc_url( home_url( '/' ) ); ?>">	
				<input type="text" id="keyword" class="search-field" value="" name="s" />
				<button type="submit" class="search-submit"><i class="fa fa-search" aria-hidden="true"></i></button>	
			</form>

			<div id="datafetch" class="search-overlay__search-results">
				<p>No results found</p>
			</div>
		</div>
	</div>
</div>