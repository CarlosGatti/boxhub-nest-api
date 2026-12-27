import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspDisplayProfileWhereInput } from './csp-display-profile-where.input';
import { Type } from 'class-transformer';
import { CspDisplayProfileOrderByWithRelationInput } from './csp-display-profile-order-by-with-relation.input';
import { Prisma } from '@prisma/client';
import { CspDisplayProfileWhereUniqueInput } from './csp-display-profile-where-unique.input';
import { Int } from '@nestjs/graphql';
import { CspDisplayProfileCountAggregateInput } from './csp-display-profile-count-aggregate.input';
import { CspDisplayProfileAvgAggregateInput } from './csp-display-profile-avg-aggregate.input';
import { CspDisplayProfileSumAggregateInput } from './csp-display-profile-sum-aggregate.input';
import { CspDisplayProfileMinAggregateInput } from './csp-display-profile-min-aggregate.input';
import { CspDisplayProfileMaxAggregateInput } from './csp-display-profile-max-aggregate.input';

@ArgsType()
export class CspDisplayProfileAggregateArgs {

    @Field(() => CspDisplayProfileWhereInput, {nullable:true})
    @Type(() => CspDisplayProfileWhereInput)
    where?: CspDisplayProfileWhereInput;

    @Field(() => [CspDisplayProfileOrderByWithRelationInput], {nullable:true})
    orderBy?: Array<CspDisplayProfileOrderByWithRelationInput>;

    @Field(() => CspDisplayProfileWhereUniqueInput, {nullable:true})
    cursor?: Prisma.AtLeast<CspDisplayProfileWhereUniqueInput, 'id' | 'facilityId_code'>;

    @Field(() => Int, {nullable:true})
    take?: number;

    @Field(() => Int, {nullable:true})
    skip?: number;

    @Field(() => CspDisplayProfileCountAggregateInput, {nullable:true})
    _count?: CspDisplayProfileCountAggregateInput;

    @Field(() => CspDisplayProfileAvgAggregateInput, {nullable:true})
    _avg?: CspDisplayProfileAvgAggregateInput;

    @Field(() => CspDisplayProfileSumAggregateInput, {nullable:true})
    _sum?: CspDisplayProfileSumAggregateInput;

    @Field(() => CspDisplayProfileMinAggregateInput, {nullable:true})
    _min?: CspDisplayProfileMinAggregateInput;

    @Field(() => CspDisplayProfileMaxAggregateInput, {nullable:true})
    _max?: CspDisplayProfileMaxAggregateInput;
}
