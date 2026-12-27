import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { CspPorterWorkCalendarCountAggregate } from './csp-porter-work-calendar-count-aggregate.output';
import { CspPorterWorkCalendarMinAggregate } from './csp-porter-work-calendar-min-aggregate.output';
import { CspPorterWorkCalendarMaxAggregate } from './csp-porter-work-calendar-max-aggregate.output';

@ObjectType()
export class AggregateCspPorterWorkCalendar {

    @Field(() => CspPorterWorkCalendarCountAggregate, {nullable:true})
    _count?: CspPorterWorkCalendarCountAggregate;

    @Field(() => CspPorterWorkCalendarMinAggregate, {nullable:true})
    _min?: CspPorterWorkCalendarMinAggregate;

    @Field(() => CspPorterWorkCalendarMaxAggregate, {nullable:true})
    _max?: CspPorterWorkCalendarMaxAggregate;
}
