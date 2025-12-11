// Culture Gallery JavaScript

document.addEventListener('DOMContentLoaded', function() {
    initGalleryFilter();
    initModals();
});

// Gallery filtering functionality
function initGalleryFilter() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const cultureItems = document.querySelectorAll('.culture-item');

    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            const filter = this.getAttribute('data-filter');
            
            // Update active button
            filterButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            
            // Filter items
            filterItems(cultureItems, filter);
        });
    });
}

function filterItems(items, filter) {
    items.forEach(item => {
        const category = item.getAttribute('data-category');
        
        if (filter === 'all' || category === filter) {
            item.classList.remove('hidden');
            item.style.display = 'block';
        } else {
            item.classList.add('hidden');
            setTimeout(() => {
                if (item.classList.contains('hidden')) {
                    item.style.display = 'none';
                }
            }, 400);
        }
    });
}

// Modal functionality
function initModals() {
    // Create modal HTML structure if it doesn't exist
    if (!document.querySelector('.modal')) {
        createModalStructure();
    }
    
    const modal = document.querySelector('.modal');
    const modalClose = document.querySelector('.modal-close');
    
    // Close modal events
    if (modalClose) {
        modalClose.addEventListener('click', closeModal);
    }
    
    // Close modal when clicking outside
    window.addEventListener('click', function(e) {
        if (e.target === modal) {
            closeModal();
        }
    });
    
    // Close modal with ESC key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && modal.style.display === 'block') {
            closeModal();
        }
    });
}

function createModalStructure() {
    const modalHTML = `
        <div class="modal">
            <div class="modal-content">
                <span class="modal-close">&times;</span>
                <h2 class="modal-title"></h2>
                <img class="modal-image" src="" alt="">
                <div class="modal-text"></div>
            </div>
        </div>
    `;
    
    document.body.insertAdjacentHTML('beforeend', modalHTML);
}

// Modal content data
const modalData = {
    'pottery-modal': {
        title: 'Traditional Native American Pottery',
        image: 'https://placehold.co/600x400?text=Native+American+pottery+collection',
        content: `
            <p>Native American pottery represents one of the oldest and most sophisticated ceramic traditions in North America. Each piece tells a story of cultural heritage, spiritual beliefs, and artistic mastery passed down through generations.</p>
            
            <p>The techniques used in creating these beautiful vessels have remained largely unchanged for centuries. Clay is gathered from sacred sites, prepared using traditional methods, and shaped by hand without the use of pottery wheels. The distinctive designs often carry deep spiritual significance, representing elements of nature, tribal history, and ceremonial purposes.</p>
            
            <p>Different tribes developed their own unique styles and techniques. Pueblo pottery from the Southwest is known for its intricate geometric patterns and earth-tone colors, while Cherokee pottery from the Southeast features distinctive stamped designs and burnished surfaces.</p>
            
            <p>Today, Native American pottery continues to be an important cultural practice, with contemporary artists honoring traditional methods while also innovating and adapting their craft for modern times.</p>
        `
    },
    'regalia-modal': {
        title: 'Indigenous Ceremonial Regalia',
        image: 'https://placehold.co/600x400?text=Ceremonial+regalia+and+masks',
        content: `
            <p>Ceremonial regalia holds profound spiritual and cultural significance in Indigenous communities across North America. These sacred garments and accessories are not mere costumes, but powerful expressions of identity, spirituality, and connection to ancestral traditions.</p>
            
            <p>Each piece of regalia is carefully crafted with specific materials that hold cultural meaning. Eagle feathers represent honor and connection to the Creator, while beadwork patterns often tell stories or represent clan affiliations. The colors, designs, and materials used vary significantly between different tribes and regions.</p>
            
            <p>Masks play a particularly important role in many ceremonies, representing spirits, ancestors, or natural forces. Pacific Northwest tribes are renowned for their elaborate carved masks used in potlatch ceremonies, while Plains tribes create distinctive war bonnets for honored warriors and leaders.</p>
            
            <p>The creation of regalia is often a community effort, with knowledge passed down through families and mentorship. Today, regalia continues to be worn with pride at powwows, ceremonies, and cultural celebrations, maintaining vital connections to Indigenous heritage.</p>
        `
    },
    'tools-modal': {
        title: 'Traditional Indigenous Tools and Weapons',
        image: 'https://placehold.co/600x400?text=Traditional+tools+and+weapons',
        content: `
            <p>The ingenuity of Indigenous peoples in creating tools and weapons from natural materials demonstrates remarkable craftsmanship and deep understanding of their environment. These implements were essential for survival, hunting, warfare, and daily life.</p>
            
            <p>Arrowheads and spear points were knapped from stone using sophisticated techniques that required years to master. Different types of stone were selected for specific purposes - obsidian for its razor-sharp edge, flint for durability, and chert for its workability.</p>
            
            <p>Wooden tools included bows crafted from flexible woods like yew or osage orange, handles for stone axes, and intricate fish traps. The selection and preparation of wood required extensive knowledge of tree species and their properties.</p>
            
            <p>Many tools served multiple purposes and were designed with portability in mind. A single implement might function as a weapon, tool, and ceremonial object, reflecting the practical wisdom of nomadic lifestyles and the sacred nature of all possessions.</p>
        `
    },
    'furniture-modal': {
        title: 'Colonial Era Furniture',
        image: 'https://placehold.co/600x400?text=Colonial+furniture+collection',
        content: `
            <p>Colonial furniture represents the adaptation of European woodworking traditions to the New World environment. Craftsmen brought their skills from England, Germany, and other European countries, but had to adapt to new wood species and different living conditions.</p>
            
            <p>The furniture was built to last, using solid wood construction and traditional joinery techniques. Common pieces included Windsor chairs, trestle tables, blanket chests, and cupboards. The style was generally simple and functional, reflecting both Puritan values and the practical needs of frontier life.</p>
            
            <p>Regional variations developed as different immigrant groups settled in various areas. Pennsylvania German furniture featured distinctive painted decorations, while New England pieces were typically left in natural wood finishes. Southern colonial furniture often incorporated more elaborate designs influenced by English Georgian styles.</p>
            
            <p>The tools and techniques used by colonial furniture makers laid the foundation for American woodworking traditions that continue today. Many pieces have survived centuries of use, testament to the skill and craftsmanship of their makers.</p>
        `
    },
    'documents-modal': {
        title: 'Historical Colonial Documents',
        image: 'https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/be1140dd-541c-46eb-a361-f443d6a1d82d.png',
        content: `
            <p>Colonial documents provide invaluable insights into the daily lives, struggles, and aspirations of early North American settlers. These manuscripts, letters, and official records chronicle the transformation of a continent and the birth of new societies.</p>
            
            <p>Personal letters reveal the human side of colonial life - the loneliness of separation from family in Europe, the excitement of new opportunities, and the challenges of survival in an unfamiliar land. Diaries document everything from weather patterns to social customs, providing rich detail about colonial society.</p>
            
            <p>Official documents include land grants, trade agreements, and legal proceedings that shaped the development of colonial communities. These papers show how European legal and governmental systems were adapted to New World conditions.</p>
            
            <p>The preservation of these documents has required careful conservation efforts. Many are written on handmade paper with iron gall ink, materials that can deteriorate over time. Modern archival techniques help ensure these precious records remain available for future generations to study and appreciate.</p>
        `
    },
    'architecture-modal': {
        title: 'Colonial Architecture',
        image: 'https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/4fa5ecd6-c744-4e1e-ad18-8d11a87e79f4.png',
        content: `
            <p>Colonial architecture in North America represents a fascinating blend of European building traditions adapted to New World materials and climate conditions. The resulting styles created distinctly American architectural forms that continue to influence building design today.</p>
            
            <p>Early colonial buildings were primarily functional, designed to provide shelter and security. Log cabins, contrary to popular belief, were actually introduced by Swedish and German settlers, while English colonists initially built frame houses similar to those they knew in Europe.</p>
            
            <p>Regional variations developed based on climate, available materials, and cultural backgrounds. New England saltbox houses featured steep roofs to shed snow, while Southern plantation houses incorporated wide porches and high ceilings to cope with hot, humid summers.</p>
            
            <p>Construction techniques evolved as settlers learned to work with American timber species and developed new methods for dealing with harsh winters and hot summers. The result was a uniquely American architectural heritage that balanced European sophistication with frontier practicality.</p>
        `
    },
    'festivals-modal': {
        title: 'Modern Cultural Festivals',
        image: 'https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/e9fd08d4-848f-4ae5-a7a1-7903729da257.png',
        content: `
            <p>Modern North American cultural festivals celebrate the continent's incredible diversity, bringing together traditions from Indigenous peoples, colonial settlers, and waves of immigrants from around the world. These events serve as vibrant expressions of cultural identity and community pride.</p>
            
            <p>Powwows continue to be important gatherings for Indigenous communities, featuring traditional dancing, singing, and crafts. These events welcome visitors to learn about Native American culture while providing opportunities for Indigenous peoples to maintain and share their traditions.</p>
            
            <p>Ethnic festivals celebrate the heritage of various immigrant communities - from Oktoberfest celebrations brought by German settlers to Cinco de Mayo festivities honoring Mexican culture. These events often feature traditional foods, music, dance, and crafts from the homeland.</p>
            
            <p>Contemporary festivals also celebrate uniquely North American cultural developments, such as jazz festivals honoring this distinctly American musical form, or harvest festivals that blend various cultural traditions around the celebration of local agriculture and seasonal changes.</p>
        `
    },
    'music-modal': {
        title: 'North American Musical Heritage',
        image: 'https://placehold.co/600x400?text=Musical+instruments+and+heritage',
        content: `
            <p>North American musical heritage represents one of the continent's greatest cultural contributions to the world. From Indigenous ceremonial songs to jazz, blues, country, and rock, the musical traditions of North America have influenced global culture profoundly.</p>
            
            <p>Indigenous music traditions include ceremonial songs, storytelling through music, and the use of traditional instruments like drums, flutes, and rattles. These musical forms often serve spiritual and social functions, connecting communities to their ancestors and the natural world.</p>
            
            <p>The blending of African, European, and Indigenous musical traditions created uniquely American forms. Blues emerged from the African American experience in the South, while country music developed from the folk traditions of rural communities. Jazz, perhaps America's greatest musical export, synthesized multiple cultural influences into something entirely new.</p>
            
            <p>Modern North American music continues to evolve, incorporating influences from new immigrant communities and technological innovations. From hip-hop to electronic music, North American artists continue to push musical boundaries and influence global trends.</p>
        `
    },
    'culinary-modal': {
        title: 'North American Culinary Traditions',
        image: 'https://placehold.co/600x400?text=Traditional+North+American+cuisine',
        content: `
            <p>North American culinary traditions reflect the continent's cultural diversity and abundant natural resources. From Indigenous foods like corn, beans, and squash to dishes brought by immigrants from around the world, North American cuisine tells the story of cultural exchange and adaptation.</p>
            
            <p>Indigenous peoples developed sophisticated agricultural systems and food preservation techniques. The "Three Sisters" - corn, beans, and squash - formed the foundation of many Native American diets, while techniques like smoking fish and making pemmican allowed for food storage during harsh winters.</p>
            
            <p>Colonial settlers brought European cooking traditions but had to adapt to new ingredients and conditions. They learned from Indigenous peoples about local foods and incorporated these into their diets, creating fusion cuisines that were uniquely American.</p>
            
            <p>Waves of immigration continued to enrich North American cuisine. Italian pasta, Chinese stir-fry, Mexican tacos, and countless other dishes became part of the North American culinary landscape, often adapted to local tastes and available ingredients.</p>
        `
    },
    'textiles-modal': {
        title: 'Traditional Textile Arts',
        image: 'https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/6ddf9436-91e0-44fe-8b25-4d18fd76841e.png',
        content: `
            <p>Textile arts in North America encompass a rich variety of traditions, from Indigenous weaving and beadwork to colonial spinning and quilting. These crafts served both practical and artistic purposes, creating beautiful objects while meeting daily needs for clothing and household items.</p>
            
            <p>Indigenous textile traditions include the intricate beadwork of Plains tribes, the complex weavings of Southwestern Pueblo peoples, and the distinctive ribbon work of Woodland tribes. Each tradition uses specific techniques, patterns, and materials that carry cultural significance.</p>
            
            <p>Colonial textile production was essential for survival. Families grew flax and raised sheep, then processed the fibers into thread and cloth using spinning wheels and looms. Quilting became both a practical necessity and a social activity, with quilting bees bringing communities together.</p>
            
            <p>Regional specialties developed based on available materials and cultural influences. Pennsylvania German communities created distinctive fraktur-inspired textile designs, while New England became known for its fine woolens and linens.</p>
        `
    },
    'woodworking-modal': {
        title: 'Traditional Woodworking Crafts',
        image: 'https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/85b1cca7-8b7f-4c4c-a879-0947cdd5eac0.png',
        content: `
            <p>Woodworking has been central to North American craftsmanship since the earliest settlements. The continent's vast forests provided abundant raw materials, while diverse cultural traditions contributed various techniques and aesthetic approaches to working with wood.</p>
            
            <p>Indigenous woodworking traditions include the elaborate totem poles of Pacific Northwest tribes, the birchbark canoes of northern peoples, and the intricate wood carvings used in ceremonial contexts. These works often carry spiritual significance and represent important cultural stories.</p>
            
            <p>Colonial woodworkers brought European techniques but adapted them to American wood species. They developed new methods for working with woods like maple, cherry, and walnut, creating furniture and household items that were both functional and beautiful.</p>
            
            <p>Regional woodworking traditions emerged, such as the distinctive furniture styles of the Shakers, known for their simple, functional designs, and the elaborate carved decorations of Pennsylvania German craftsmen. These traditions continue to influence contemporary woodworking.</p>
        `
    },
    'visual-arts-modal': {
        title: 'Contemporary Visual Arts',
        image: 'https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/e21540f2-ece6-46b6-9a8b-9327f7be1b7f.png',
        content: `
            <p>Contemporary North American visual arts reflect the continent's cultural diversity and ongoing dialogue between tradition and innovation. Artists draw inspiration from Indigenous heritage, colonial history, immigrant experiences, and modern global influences.</p>
            
            <p>Indigenous artists continue to work in traditional media while also exploring contemporary forms. Painters, sculptors, and multimedia artists address themes of cultural identity, environmental concerns, and the ongoing effects of colonization through their work.</p>
            
            <p>The influence of various immigrant communities has enriched North American visual arts. Mexican muralism, European modernism, Asian calligraphy, and African textile traditions have all contributed to the development of distinctly North American artistic expressions.</p>
            
            <p>Contemporary artists often address social and political issues through their work, using art as a means of commentary and activism. Environmental art, social justice themes, and explorations of identity continue to be important subjects in North American visual arts.</p>
        `
    }
};

// Open modal function
function openModal(modalId) {
    const modal = document.querySelector('.modal');
    const modalTitle = document.querySelector('.modal-title');
    const modalImage = document.querySelector('.modal-image');
    const modalText = document.querySelector('.modal-text');
    
    const data = modalData[modalId];
    
    if (data && modal) {
        modalTitle.textContent = data.title;
        modalImage.src = data.image;
        modalImage.alt = data.title;
        modalText.innerHTML = data.content;
        
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
        
        // Focus management for accessibility
        modal.focus();
    }
}

// Close modal function
function closeModal() {
    const modal = document.querySelector('.modal');
    if (modal) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
}

// Make functions globally available
window.openModal = openModal;
window.closeModal = closeModal;