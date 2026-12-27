import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspHousingPodUpdateInput } from './csp-housing-pod-update.input';
import { Type } from 'class-transformer';
import { Prisma } from '@prisma/client';
import { CspHousingPodWhereUniqueInput } from './csp-housing-pod-where-unique.input';

@ArgsType()
export class UpdateOneCspHousingPodArgs {

    @Field(() => CspHousingPodUpdateInput, {nullable:false})
    @Type(() => CspHousingPodUpdateInput)
    data!: CspHousingPodUpdateInput;

    @Field(() => CspHousingPodWhereUniqueInput, {nullable:false})
    @Type(() => CspHousingPodWhereUniqueInput)
    where!: Prisma.AtLeast<CspHousingPodWhereUniqueInput, 'id' | 'facilityId_code'>;
}
