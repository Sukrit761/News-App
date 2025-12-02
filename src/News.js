import React, { Component } from 'react'
import NewsItem from './NewsItem'
import Spinner from './Spinner' 
import PropTypes from 'prop-types'


export default class News extends Component {
// static defaultProps={
//   country:'in',
//   pageSize:8

// }

// static propTypes = {
//   country:PropTypes.string,
//   pageSize:PropTypes.number
// }

  articles = [
    {
      "status": "ok",
      "totalResults":200,
      "articles": [
        {
          "source": {
            "id": "wired",
            "name": "Wired"
          },
          "author": "Reece Rogers",
          "title": "‘Beautiful’ and ‘Hard to Read’: Designers React to Apple’s Liquid Glass Update",
          "description": "Software designers, even those impressed by Apple’s refreshed look at WWDC 2025, are concerned about the readability of the company’s new see-through aesthetic.",
          "url": "https://www.wired.com/story/designers-react-to-apple-liquid-glass/",
          "urlToImage": "https://media.wired.com/photos/684722c94c3cf40b5be20ab9/191:100/w_1280,c_limit/Apple-WWDC25-Liquid-Glass-hero-250609.jpg",
          "publishedAt": "2025-06-10T02:11:49Z",
          "content": "Apples translucent design update for iOS 26, called Liquid Glass, is now available to developers, with a public beta scheduled for next month. The refreshApples first major interface overhaul in 10 y… [+2677 chars]"
        },
        {
          "source": {
            "id": "the-verge",
            "name": "The Verge"
          },
          "author": "Jess Weatherbed",
          "title": "Apple’s Journal app is finally coming to other platforms",
          "description": "After two years as an iPhone exclusive, Apple’s Journal app will soon be available on Mac and iPad. Apple announced at WWDC on Monday that its latest macOS 26 and iPadOS 26 updates will support the Journal app, which helps users track their daily activities a…",
          "url": "https://www.theverge.com/news/684163/apple-journal-app-ipad-mac-support-availability",
          "urlToImage": "https://platform.theverge.com/wp-content/uploads/sites/2/2025/06/Apple-WWDC25-iPadOS-26-Journal-app-250609_big.jpg.large_2x.jpg?quality=90&strip=all&crop=0%2C13.350785340314%2C100%2C73.298429319372&w=1200",
          "publishedAt": "2025-06-10T11:33:37Z",
          "content": "Being able to personalize Journal entries with doodles on iPad is a nice touch.\r\n\n\nAfter two years as an iPhone exclusive, Apple’s Journal app will soon be available on Mac and iPad. Apple announced … [+1213 chars]"
        },
        {
          "source": {
            "id": "the-verge",
            "name": "The Verge"
          },
          "author": "David Pierce",
          "title": "Hang on, did the iPad just become a computer?",
          "description": "I genuinely never expected to say this: it appears Apple finally figured out multitasking on the iPad. With iPadOS 26, the company hasn't completely taken off the guardrails for how you can use and place apps on your tablet, but it came awfully close. With a …",
          "url": "https://www.theverge.com/ipad/684229/ipados-26-hands-on-multitasking-mac",
          "urlToImage": "https://platform.theverge.com/wp-content/uploads/sites/2/2025/06/IMG_0005.jpeg?quality=90&strip=all&crop=0%2C12.329204443877%2C100%2C75.341591112246&w=1200",
          "publishedAt": "2025-06-10T13:22:20Z",
          "content": "Hang on, did the iPad just become a computer?\r\nApple wont give us a Mac-powered tablet. But it may have finally done the next best thing.\r\nHang on, did the iPad just become a computer?\r\nApple wont gi… [+6030 chars]"
        },
        {
          "source": {
            "id": null,
            "name": "Gizmodo.com"
          },
          "author": "Gizmodo Deals",
          "title": "Sold at Launch Price for Months, AirTags Finally Hit a New Low Close to Black Friday Prices",
          "description": "AirTags are the most popular trackers for never losing your belongings anymore.",
          "url": "https://gizmodo.com/sold-at-launch-price-for-months-airtags-finally-hit-a-new-low-close-to-black-friday-prices-2000613643",
          "urlToImage": "https://gizmodo.com/app/uploads/2025/01/AirTags-1200x675.jpg",
          "publishedAt": "2025-06-10T11:10:07Z",
          "content": "For a very long time, the single Apple AirTag remained close to its original launch price. But this Tuesday marks a turning point as Amazon unveils an all-time low price which brings the AirTag withi… [+2360 chars]"
        },
        {
          "source": {
            "id": "wired",
            "name": "Wired"
          },
          "author": "Reece Rogers",
          "title": "Beautiful and Hard to Read: Designers React to Apple’s Liquid Glass Update",
          "description": "Software designers, even those impressed by Apple’s refreshed look at WWDC 2025, are concerned about the readability of the company’s new see-through aesthetic.",
          "url": "https://www.wired.com/story/designers-react-to-apple-liquid-glass/",
          "urlToImage": "https://media.wired.com/photos/684722c94c3cf40b5be20ab9/191:100/w_1280,c_limit/Apple-WWDC25-Liquid-Glass-hero-250609.jpg",
          "publishedAt": "2025-06-10T02:11:49Z",
          "content": "Apples translucent design update for iOS 26, called Liquid Glass, is now available to developers, with a public beta scheduled for next month. The refreshApples first major interface overhaul in 10 y… [+2677 chars]"
        },
        {
          "source": {
            "id": "the-verge",
            "name": "The Verge"
          },
          "author": "Jess Weatherbed",
          "title": "Apple’s Journal app is finally coming to other platforms",
          "description": "After two years as an iPhone exclusive, Apple’s Journal app will soon be available on Mac and iPad. Apple announced at WWDC on Monday that its latest macOS 26 and iPadOS 26 updates will support the Journal app, which helps users track their daily activities a…",
          "url": "https://www.theverge.com/news/684163/apple-journal-app-ipad-mac-support-availability",
          "urlToImage": "https://platform.theverge.com/wp-content/uploads/sites/2/2025/06/Apple-WWDC25-iPadOS-26-Journal-app-250609_big.jpg.large_2x.jpg?quality=90&strip=all&crop=0%2C13.350785340314%2C100%2C73.298429319372&w=1200",
          "publishedAt": "2025-06-10T11:33:37Z",
          "content": "Being able to personalize Journal entries with doodles on iPad is a nice touch.\r\n\n\nAfter two years as an iPhone exclusive, Apple’s Journal app will soon be available on Mac and iPad. Apple announced … [+1213 chars]"
        },
        {
          "source": {
            "id": "the-verge",
            "name": "The Verge"
          },
          "author": "David Pierce",
          "title": "Hang on, did the iPad just become a computer?",
          "description": "I genuinely never expected to say this: it appears Apple finally figured out multitasking on the iPad. With iPadOS 26, the company hasn't completely taken off the guardrails for how you can use and place apps on your tablet, but it came awfully close. With a …",
          "url": "https://www.theverge.com/ipad/684229/ipados-26-hands-on-multitasking-mac",
          "urlToImage": "https://platform.theverge.com/wp-content/uploads/sites/2/2025/06/IMG_0005.jpeg?quality=90&strip=all&crop=0%2C12.329204443877%2C100%2C75.341591112246&w=1200",
          "publishedAt": "2025-06-10T13:22:20Z",
          "content": "Hang on, did the iPad just become a computer?\r\nApple wont give us a Mac-powered tablet. But it may have finally done the next best thing.\r\nHang on, did the iPad just become a computer?\r\nApple wont gi… [+6030 chars]"
        },
        {
          "source": {
            "id": null,
            "name": "Gizmodo.com"
          },
          "author": "Gizmodo Deals",
          "title": "Sold at Launch Price for Months, AirTags Finally Hit a New Low Close to Black Friday Prices",
          "description": "AirTags are the most popular trackers for never losing your belongings anymore.",
          "url": "https://gizmodo.com/sold-at-launch-price-for-months-airtags-finally-hit-a-new-low-close-to-black-friday-prices-2000613643",
          "urlToImage": "https://gizmodo.com/app/uploads/2025/01/AirTags-1200x675.jpg",
          "publishedAt": "2025-06-10T11:10:07Z",
          "content": "For a very long time, the single Apple AirTag remained close to its original launch price. But this Tuesday marks a turning point as Amazon unveils an all-time low price which brings the AirTag withi… [+2360 chars]"
        },
        {
          "source": {
            "id": null,
            "name": "Gizmodo.com"
          },
          "author": "Brittany Vincent",
          "title": "Beats Studio Pro Headphones Are Now Over 50% Off on Amazon, Much Cheaper Than AirPods Max",
          "description": "You can get a pair of Beats Studio Pro headphones for less than $200 thanks to this limited-time sale.",
          "url": "https://gizmodo.com/beats-studio-pro-headphones-are-now-over-50-off-on-amazon-much-cheaper-than-airpods-max-2000613432",
          "urlToImage": "https://gizmodo.com/app/uploads/2025/06/beatsstudiopro-1200x675.jpg",
          "publishedAt": "2025-06-10T13:40:37Z",
          "content": "Headphones are a dime a dozen, and it always feels good when you find the pair that work best for you. It’s even better when you can find some that you don’t have to pay an arm and a leg for. Spendin… [+2218 chars]"
        },


      ]
    }

  ]
  constructor() {
    super();
    console.log("hello");
    this.state = {
      articles:[],
      loading: false,
      page: 1, // ← add this!
        totalResults: 0
    };


  }
  async componentDidMount() {
  let url=`https://newsapi.org/v2/top-headlines?country=us&category=business&apiKey=3d34fe6b99a64041a1d02e990d837034&page=1&pageSize=${this.props.pageSize}`;
  // let url = `https://newsapi.org/v2/top-headlines?country=${this.props.country}&apiKey=3d34fe6b99a64041a1d02e990d837034&page=1&pageSize=${this.props.pageSize}`;
   this.setState({loading:true});
  
    let data = await fetch(url);
    let parseData = await data.json();
    
    console.log(parseData);
   
    this.setState({
      articles: parseData.articles,
      totalResults: parseData.totalResults,
       loading:false
    });
    
  
}

  handelPrevClick = async () => {
    console.log("previous");
     let url=`https://newsapi.org/v2/top-headlines?country=us&category=business&apiKey=3d34fe6b99a64041a1d02e990d837034&page=${this.state.page -1}&pageSize=${this.props.pageSize}`;
    
    // let url = `https://newsapi.org/v2/top-headlines?country=${this.props.country}&apiKey=3d34fe6b99a64041a1d02e990d837034&page=${this.state.page - 1}&pageSize=${this.props.pageSize}`;
     this.setState({loading:true});
    let data = await fetch(url);
    let parseData = await data.json();

    this.setState({
      page: this.state.page - 1,
      articles: parseData.articles,
      totalResults: parseData.totalResults,
      loading:false
    });

  }
  handelNextClick = async () => {
    const {page}=this.state;
    const pageSize=this.props.pageSize;
    if (!(this.state.page + 1 > Math.ceil(this.state.totalResults / pageSize))) {  
      // let url = `https://newsapi.org/v2/top-headlines?country=${this.props.country}&apiKey=3d34fe6b99a64041a1d02e990d837034&page=${this.state.page + 1}&pageSize=${this.props.pageSize}`;
    let url=`https://newsapi.org/v2/top-headlines?country=us&category=business&apiKey=3d34fe6b99a64041a1d02e990d837034&page=${this.state.page +1}&pageSize=${this.props.pageSize}`;
    
      this.setState({loading:true});
      let data = await fetch(url);
      let parseData = await data.json();
     
      this.setState({
        page: page+ 1,
        articles: parseData.articles,
        totalResults: parseData.totalResults,
        loading: false
      });
    }
    
  }
  render() {

    return (
      <div className="container my-3">
        <h1 className="text-center ">NEUZ-A News App </h1>
        {this.state.loading && <Spinner/>}
        <div className="row">
          {!this.state.loading && this.state.articles.map((element, index) => {
            return (
              <div className="col-md-4" key={element.url + element.publishedAt + index}>
                <NewsItem
                  title={element.title ? element.title.slice(0, 45) : ""}
                  description={element.description ? element.description.slice(0, 88) : ""}
                  imageUrl={element.urlToImage}
                  newsUrl={element.url}
                />
              </div>
            );
          })}

        </div>
        <div className="container d-flex justify-content-between">
          <button disabled={this.state.page <= 1} type="button" className="btn btn-light" onClick={this.handelPrevClick}>Previous</button>
          <button disabled={this.state.page + 1 > Math.ceil(this.state.totalResults/this.props.pageSize)} type="button" className="btn btn-dark" onClick={this.handelNextClick}>Next</button>
        </div>

      </div>
    )
  }
}
