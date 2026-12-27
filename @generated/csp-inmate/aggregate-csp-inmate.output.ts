import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { CspInmateCountAggregate } from './csp-inmate-count-aggregate.output';
import { CspInmateMinAggregate } from './csp-inmate-min-aggregate.output';
import { CspInmateMaxAggregate } from './csp-inmate-max-aggregate.output';

@ObjectType()
export class AggregateCspInmate {

    @Field(() => CspInmateCountAggregate, {nullable:true})
    _count?: CspInmateCountAggregate;

    @Field(() => CspInmateMinAggregate, {nullable:true})
    _min?: CspInmateMinAggregate;

    @Field(() => CspInmateMaxAggregate, {nullable:true})
    _max?: CspInmateMaxAggregate;
}
