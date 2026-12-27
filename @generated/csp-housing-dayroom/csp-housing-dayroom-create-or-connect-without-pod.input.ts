import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspHousingDayroomWhereUniqueInput } from './csp-housing-dayroom-where-unique.input';
import { Type } from 'class-transformer';
import { CspHousingDayroomCreateWithoutPodInput } from './csp-housing-dayroom-create-without-pod.input';

@InputType()
export class CspHousingDayroomCreateOrConnectWithoutPodInput {

    @Field(() => CspHousingDayroomWhereUniqueInput, {nullable:false})
    @Type(() => CspHousingDayroomWhereUniqueInput)
    where!: Prisma.AtLeast<CspHousingDayroomWhereUniqueInput, 'id' | 'podId_code'>;

    @Field(() => CspHousingDayroomCreateWithoutPodInput, {nullable:false})
    @Type(() => CspHousingDayroomCreateWithoutPodInput)
    create!: CspHousingDayroomCreateWithoutPodInput;
}
