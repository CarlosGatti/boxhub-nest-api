import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspPorterPositionWhereInput } from './csp-porter-position-where.input';
import { Type } from 'class-transformer';
import { CspPorterPositionOrderByWithRelationInput } from './csp-porter-position-order-by-with-relation.input';
import { Prisma } from '@prisma/client';
import { CspPorterPositionWhereUniqueInput } from './csp-porter-position-where-unique.input';
import { Int } from '@nestjs/graphql';
import { CspPorterPositionScalarFieldEnum } from './csp-porter-position-scalar-field.enum';

@ArgsType()
export class FindFirstCspPorterPositionOrThrowArgs {

    @Field(() => CspPorterPositionWhereInput, {nullable:true})
    @Type(() => CspPorterPositionWhereInput)
    where?: CspPorterPositionWhereInput;

    @Field(() => [CspPorterPositionOrderByWithRelationInput], {nullable:true})
    orderBy?: Array<CspPorterPositionOrderByWithRelationInput>;

    @Field(() => CspPorterPositionWhereUniqueInput, {nullable:true})
    cursor?: Prisma.AtLeast<CspPorterPositionWhereUniqueInput, 'id' | 'facilityId_code'>;

    @Field(() => Int, {nullable:true})
    take?: number;

    @Field(() => Int, {nullable:true})
    skip?: number;

    @Field(() => [CspPorterPositionScalarFieldEnum], {nullable:true})
    distinct?: Array<keyof typeof CspPorterPositionScalarFieldEnum>;
}
