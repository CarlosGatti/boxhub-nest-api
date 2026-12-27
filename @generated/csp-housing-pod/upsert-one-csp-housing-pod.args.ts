import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspHousingPodWhereUniqueInput } from './csp-housing-pod-where-unique.input';
import { Type } from 'class-transformer';
import { CspHousingPodCreateInput } from './csp-housing-pod-create.input';
import { CspHousingPodUpdateInput } from './csp-housing-pod-update.input';

@ArgsType()
export class UpsertOneCspHousingPodArgs {

    @Field(() => CspHousingPodWhereUniqueInput, {nullable:false})
    @Type(() => CspHousingPodWhereUniqueInput)
    where!: Prisma.AtLeast<CspHousingPodWhereUniqueInput, 'id' | 'facilityId_code'>;

    @Field(() => CspHousingPodCreateInput, {nullable:false})
    @Type(() => CspHousingPodCreateInput)
    create!: CspHousingPodCreateInput;

    @Field(() => CspHousingPodUpdateInput, {nullable:false})
    @Type(() => CspHousingPodUpdateInput)
    update!: CspHousingPodUpdateInput;
}
