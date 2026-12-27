import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { CspHousingAssignmentCountAggregate } from './csp-housing-assignment-count-aggregate.output';
import { CspHousingAssignmentAvgAggregate } from './csp-housing-assignment-avg-aggregate.output';
import { CspHousingAssignmentSumAggregate } from './csp-housing-assignment-sum-aggregate.output';
import { CspHousingAssignmentMinAggregate } from './csp-housing-assignment-min-aggregate.output';
import { CspHousingAssignmentMaxAggregate } from './csp-housing-assignment-max-aggregate.output';

@ObjectType()
export class CspHousingAssignmentGroupBy {

    @Field(() => String, {nullable:false})
    id!: string;

    @Field(() => String, {nullable:false})
    inmateId!: string;

    @Field(() => String, {nullable:false})
    cellId!: string;

    @Field(() => Date, {nullable:false})
    startedAt!: Date | string;

    @Field(() => Date, {nullable:true})
    endedAt?: Date | string;

    @Field(() => Date, {nullable:true})
    verifiedAt?: Date | string;

    @Field(() => Int, {nullable:true})
    verifiedByUserId?: number;

    @Field(() => String, {nullable:true})
    note?: string;

    @Field(() => CspHousingAssignmentCountAggregate, {nullable:true})
    _count?: CspHousingAssignmentCountAggregate;

    @Field(() => CspHousingAssignmentAvgAggregate, {nullable:true})
    _avg?: CspHousingAssignmentAvgAggregate;

    @Field(() => CspHousingAssignmentSumAggregate, {nullable:true})
    _sum?: CspHousingAssignmentSumAggregate;

    @Field(() => CspHousingAssignmentMinAggregate, {nullable:true})
    _min?: CspHousingAssignmentMinAggregate;

    @Field(() => CspHousingAssignmentMaxAggregate, {nullable:true})
    _max?: CspHousingAssignmentMaxAggregate;
}
