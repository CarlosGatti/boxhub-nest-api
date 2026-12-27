import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspFacilityMemberWhereInput } from './csp-facility-member-where.input';
import { Type } from 'class-transformer';
import { CspFacilityMemberOrderByWithRelationInput } from './csp-facility-member-order-by-with-relation.input';
import { Prisma } from '@prisma/client';
import { CspFacilityMemberWhereUniqueInput } from './csp-facility-member-where-unique.input';
import { Int } from '@nestjs/graphql';
import { CspFacilityMemberCountAggregateInput } from './csp-facility-member-count-aggregate.input';
import { CspFacilityMemberAvgAggregateInput } from './csp-facility-member-avg-aggregate.input';
import { CspFacilityMemberSumAggregateInput } from './csp-facility-member-sum-aggregate.input';
import { CspFacilityMemberMinAggregateInput } from './csp-facility-member-min-aggregate.input';
import { CspFacilityMemberMaxAggregateInput } from './csp-facility-member-max-aggregate.input';

@ArgsType()
export class CspFacilityMemberAggregateArgs {

    @Field(() => CspFacilityMemberWhereInput, {nullable:true})
    @Type(() => CspFacilityMemberWhereInput)
    where?: CspFacilityMemberWhereInput;

    @Field(() => [CspFacilityMemberOrderByWithRelationInput], {nullable:true})
    orderBy?: Array<CspFacilityMemberOrderByWithRelationInput>;

    @Field(() => CspFacilityMemberWhereUniqueInput, {nullable:true})
    cursor?: Prisma.AtLeast<CspFacilityMemberWhereUniqueInput, 'id' | 'facilityId_userId'>;

    @Field(() => Int, {nullable:true})
    take?: number;

    @Field(() => Int, {nullable:true})
    skip?: number;

    @Field(() => CspFacilityMemberCountAggregateInput, {nullable:true})
    _count?: CspFacilityMemberCountAggregateInput;

    @Field(() => CspFacilityMemberAvgAggregateInput, {nullable:true})
    _avg?: CspFacilityMemberAvgAggregateInput;

    @Field(() => CspFacilityMemberSumAggregateInput, {nullable:true})
    _sum?: CspFacilityMemberSumAggregateInput;

    @Field(() => CspFacilityMemberMinAggregateInput, {nullable:true})
    _min?: CspFacilityMemberMinAggregateInput;

    @Field(() => CspFacilityMemberMaxAggregateInput, {nullable:true})
    _max?: CspFacilityMemberMaxAggregateInput;
}
