import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspHousingTierWhereInput } from './csp-housing-tier-where.input';
import { Type } from 'class-transformer';
import { CspHousingTierOrderByWithRelationInput } from './csp-housing-tier-order-by-with-relation.input';
import { Prisma } from '@prisma/client';
import { CspHousingTierWhereUniqueInput } from './csp-housing-tier-where-unique.input';
import { Int } from '@nestjs/graphql';
import { CspHousingTierScalarFieldEnum } from './csp-housing-tier-scalar-field.enum';

@ArgsType()
export class FindFirstCspHousingTierOrThrowArgs {

    @Field(() => CspHousingTierWhereInput, {nullable:true})
    @Type(() => CspHousingTierWhereInput)
    where?: CspHousingTierWhereInput;

    @Field(() => [CspHousingTierOrderByWithRelationInput], {nullable:true})
    orderBy?: Array<CspHousingTierOrderByWithRelationInput>;

    @Field(() => CspHousingTierWhereUniqueInput, {nullable:true})
    cursor?: Prisma.AtLeast<CspHousingTierWhereUniqueInput, 'id' | 'dayroomId_code'>;

    @Field(() => Int, {nullable:true})
    take?: number;

    @Field(() => Int, {nullable:true})
    skip?: number;

    @Field(() => [CspHousingTierScalarFieldEnum], {nullable:true})
    distinct?: Array<keyof typeof CspHousingTierScalarFieldEnum>;
}
