import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspHousingPodWhereInput } from './csp-housing-pod-where.input';
import { Type } from 'class-transformer';
import { CspHousingPodOrderByWithRelationInput } from './csp-housing-pod-order-by-with-relation.input';
import { Prisma } from '@prisma/client';
import { CspHousingPodWhereUniqueInput } from './csp-housing-pod-where-unique.input';
import { Int } from '@nestjs/graphql';
import { CspHousingPodScalarFieldEnum } from './csp-housing-pod-scalar-field.enum';

@ArgsType()
export class FindFirstCspHousingPodOrThrowArgs {

    @Field(() => CspHousingPodWhereInput, {nullable:true})
    @Type(() => CspHousingPodWhereInput)
    where?: CspHousingPodWhereInput;

    @Field(() => [CspHousingPodOrderByWithRelationInput], {nullable:true})
    orderBy?: Array<CspHousingPodOrderByWithRelationInput>;

    @Field(() => CspHousingPodWhereUniqueInput, {nullable:true})
    cursor?: Prisma.AtLeast<CspHousingPodWhereUniqueInput, 'id' | 'facilityId_code'>;

    @Field(() => Int, {nullable:true})
    take?: number;

    @Field(() => Int, {nullable:true})
    skip?: number;

    @Field(() => [CspHousingPodScalarFieldEnum], {nullable:true})
    distinct?: Array<keyof typeof CspHousingPodScalarFieldEnum>;
}
