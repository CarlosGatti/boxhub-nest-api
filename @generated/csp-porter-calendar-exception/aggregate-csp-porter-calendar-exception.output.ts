import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { CspPorterCalendarExceptionCountAggregate } from './csp-porter-calendar-exception-count-aggregate.output';
import { CspPorterCalendarExceptionAvgAggregate } from './csp-porter-calendar-exception-avg-aggregate.output';
import { CspPorterCalendarExceptionSumAggregate } from './csp-porter-calendar-exception-sum-aggregate.output';
import { CspPorterCalendarExceptionMinAggregate } from './csp-porter-calendar-exception-min-aggregate.output';
import { CspPorterCalendarExceptionMaxAggregate } from './csp-porter-calendar-exception-max-aggregate.output';

@ObjectType()
export class AggregateCspPorterCalendarException {

    @Field(() => CspPorterCalendarExceptionCountAggregate, {nullable:true})
    _count?: CspPorterCalendarExceptionCountAggregate;

    @Field(() => CspPorterCalendarExceptionAvgAggregate, {nullable:true})
    _avg?: CspPorterCalendarExceptionAvgAggregate;

    @Field(() => CspPorterCalendarExceptionSumAggregate, {nullable:true})
    _sum?: CspPorterCalendarExceptionSumAggregate;

    @Field(() => CspPorterCalendarExceptionMinAggregate, {nullable:true})
    _min?: CspPorterCalendarExceptionMinAggregate;

    @Field(() => CspPorterCalendarExceptionMaxAggregate, {nullable:true})
    _max?: CspPorterCalendarExceptionMaxAggregate;
}
