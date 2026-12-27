import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { CspInmateTemporaryStatusCountAggregate } from './csp-inmate-temporary-status-count-aggregate.output';
import { CspInmateTemporaryStatusMinAggregate } from './csp-inmate-temporary-status-min-aggregate.output';
import { CspInmateTemporaryStatusMaxAggregate } from './csp-inmate-temporary-status-max-aggregate.output';

@ObjectType()
export class AggregateCspInmateTemporaryStatus {

    @Field(() => CspInmateTemporaryStatusCountAggregate, {nullable:true})
    _count?: CspInmateTemporaryStatusCountAggregate;

    @Field(() => CspInmateTemporaryStatusMinAggregate, {nullable:true})
    _min?: CspInmateTemporaryStatusMinAggregate;

    @Field(() => CspInmateTemporaryStatusMaxAggregate, {nullable:true})
    _max?: CspInmateTemporaryStatusMaxAggregate;
}
