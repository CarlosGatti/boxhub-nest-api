import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { CspOperationsFacilityCountAggregate } from './csp-operations-facility-count-aggregate.output';
import { CspOperationsFacilityMinAggregate } from './csp-operations-facility-min-aggregate.output';
import { CspOperationsFacilityMaxAggregate } from './csp-operations-facility-max-aggregate.output';

@ObjectType()
export class AggregateCspOperationsFacility {

    @Field(() => CspOperationsFacilityCountAggregate, {nullable:true})
    _count?: CspOperationsFacilityCountAggregate;

    @Field(() => CspOperationsFacilityMinAggregate, {nullable:true})
    _min?: CspOperationsFacilityMinAggregate;

    @Field(() => CspOperationsFacilityMaxAggregate, {nullable:true})
    _max?: CspOperationsFacilityMaxAggregate;
}
