import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspDeescalationRequestWhereInput } from './csp-deescalation-request-where.input';
import { Type } from 'class-transformer';
import { CspDeescalationRequestOrderByWithRelationInput } from './csp-deescalation-request-order-by-with-relation.input';
import { Prisma } from '@prisma/client';
import { CspDeescalationRequestWhereUniqueInput } from './csp-deescalation-request-where-unique.input';
import { Int } from '@nestjs/graphql';
import { CspDeescalationRequestCountAggregateInput } from './csp-deescalation-request-count-aggregate.input';
import { CspDeescalationRequestAvgAggregateInput } from './csp-deescalation-request-avg-aggregate.input';
import { CspDeescalationRequestSumAggregateInput } from './csp-deescalation-request-sum-aggregate.input';
import { CspDeescalationRequestMinAggregateInput } from './csp-deescalation-request-min-aggregate.input';
import { CspDeescalationRequestMaxAggregateInput } from './csp-deescalation-request-max-aggregate.input';

@ArgsType()
export class CspDeescalationRequestAggregateArgs {

    @Field(() => CspDeescalationRequestWhereInput, {nullable:true})
    @Type(() => CspDeescalationRequestWhereInput)
    where?: CspDeescalationRequestWhereInput;

    @Field(() => [CspDeescalationRequestOrderByWithRelationInput], {nullable:true})
    orderBy?: Array<CspDeescalationRequestOrderByWithRelationInput>;

    @Field(() => CspDeescalationRequestWhereUniqueInput, {nullable:true})
    cursor?: Prisma.AtLeast<CspDeescalationRequestWhereUniqueInput, 'id' | 'facilityId_publicId'>;

    @Field(() => Int, {nullable:true})
    take?: number;

    @Field(() => Int, {nullable:true})
    skip?: number;

    @Field(() => CspDeescalationRequestCountAggregateInput, {nullable:true})
    _count?: CspDeescalationRequestCountAggregateInput;

    @Field(() => CspDeescalationRequestAvgAggregateInput, {nullable:true})
    _avg?: CspDeescalationRequestAvgAggregateInput;

    @Field(() => CspDeescalationRequestSumAggregateInput, {nullable:true})
    _sum?: CspDeescalationRequestSumAggregateInput;

    @Field(() => CspDeescalationRequestMinAggregateInput, {nullable:true})
    _min?: CspDeescalationRequestMinAggregateInput;

    @Field(() => CspDeescalationRequestMaxAggregateInput, {nullable:true})
    _max?: CspDeescalationRequestMaxAggregateInput;
}
