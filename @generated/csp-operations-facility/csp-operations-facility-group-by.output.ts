import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { CspOperationsFacilityCountAggregate } from './csp-operations-facility-count-aggregate.output';
import { CspOperationsFacilityMinAggregate } from './csp-operations-facility-min-aggregate.output';
import { CspOperationsFacilityMaxAggregate } from './csp-operations-facility-max-aggregate.output';

@ObjectType()
export class CspOperationsFacilityGroupBy {

    @Field(() => String, {nullable:false})
    id!: string;

    @Field(() => String, {nullable:false})
    code!: string;

    @Field(() => String, {nullable:false})
    name!: string;

    @Field(() => String, {nullable:false})
    timezone!: string;

    @Field(() => String, {nullable:true})
    scheduleUnitId?: string;

    @Field(() => Date, {nullable:false})
    createdAt!: Date | string;

    @Field(() => Date, {nullable:false})
    updatedAt!: Date | string;

    @Field(() => CspOperationsFacilityCountAggregate, {nullable:true})
    _count?: CspOperationsFacilityCountAggregate;

    @Field(() => CspOperationsFacilityMinAggregate, {nullable:true})
    _min?: CspOperationsFacilityMinAggregate;

    @Field(() => CspOperationsFacilityMaxAggregate, {nullable:true})
    _max?: CspOperationsFacilityMaxAggregate;
}
