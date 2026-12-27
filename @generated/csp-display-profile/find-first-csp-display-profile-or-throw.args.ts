import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspDisplayProfileWhereInput } from './csp-display-profile-where.input';
import { Type } from 'class-transformer';
import { CspDisplayProfileOrderByWithRelationInput } from './csp-display-profile-order-by-with-relation.input';
import { Prisma } from '@prisma/client';
import { CspDisplayProfileWhereUniqueInput } from './csp-display-profile-where-unique.input';
import { Int } from '@nestjs/graphql';
import { CspDisplayProfileScalarFieldEnum } from './csp-display-profile-scalar-field.enum';

@ArgsType()
export class FindFirstCspDisplayProfileOrThrowArgs {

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

    @Field(() => [CspDisplayProfileScalarFieldEnum], {nullable:true})
    distinct?: Array<keyof typeof CspDisplayProfileScalarFieldEnum>;
}
