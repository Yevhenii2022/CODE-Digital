import * as React from 'react';
import {addFilter} from '@wordpress/hooks';
import {createElement} from '@wordpress/element';

const addCircleToButton = (saveElement, blockType, attributes) => {
	if (blockType.name !== 'core/button' || !attributes.className ||
		(!attributes.className.includes('is-style-yellow-fill')
			&& !attributes.className.includes('is-style-yellow-outline'))) {
		return saveElement;
	}

	const newContent = (
		<>
			<div className='circle' />
			{saveElement.props.children}
		</>
	);
	return createElement(saveElement.type, saveElement.props, newContent);
};

addFilter('blocks.getSaveElement', 'kd/add-circle-to-button', addCircleToButton);
