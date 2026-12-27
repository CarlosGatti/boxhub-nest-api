import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspHousingDayroomWhereInput } from './csp-housing-dayroom-where.input';
import { Type } from 'class-transformer';
import { CspHousingDayroomOrderByWithRelationInput } from './csp-housing-dayroom-order-by-with-relation.input';
import { Prisma } from '@prisma/client';
import { CspHousingDayroomWhereUniqueInput } from './csp-housing-dayroom-where-unique.input';
import { Int } from '@nestjs/graphql';
import { CspHousingDayroomScalarFieldEnum } from './csp-housing-dayroom-scalar-field.enum';

@ArgsType()
export class FindFirstCspHousingDayroomOrThrowArgs {

    @Field(() => CspHousingDayroomWhereInput, {nullable:true})
    @Type(() => CspHousingDayroomWhereInput)
    where?: CspHousingDayroomWhereInput;

    @Field(() => [CspHousingDayroomOrderByWithRelationInput], {nullable:true})
    orderBy?: Array<CspHousingDayroomOrderByWithRelationInput>;

    @Field(() => CspHousingDayroomWhereUniqueInput, {nullable:true})
    cursor?: Prisma.AtLeast<CspHousingDayroomWhereUniqueInput, 'id' | 'podId_code'>;

    @Field(() => Int, {nullable:true})
    take?: number;

    @Field(() => Int, {nullable:true})
    skip?: number;

    @Field(() => [CspHousingDayroomScalarFieldEnum], {nullable:true})
    distinct?: Array<keyof typeof CspHousingDayroomScalarFieldEnum>;
}
