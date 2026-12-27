import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspHousingDayroomWhereUniqueInput } from './csp-housing-dayroom-where-unique.input';
import { Type } from 'class-transformer';
import { CspHousingDayroomUpdateWithoutPodInput } from './csp-housing-dayroom-update-without-pod.input';

@InputType()
export class CspHousingDayroomUpdateWithWhereUniqueWithoutPodInput {

    @Field(() => CspHousingDayroomWhereUniqueInput, {nullable:false})
    @Type(() => CspHousingDayroomWhereUniqueInput)
    where!: Prisma.AtLeast<CspHousingDayroomWhereUniqueInput, 'id' | 'podId_code'>;

    @Field(() => CspHousingDayroomUpdateWithoutPodInput, {nullable:false})
    @Type(() => CspHousingDayroomUpdateWithoutPodInput)
    data!: CspHousingDayroomUpdateWithoutPodInput;
}
