import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspHousingDayroomCreateWithoutPodInput } from './csp-housing-dayroom-create-without-pod.input';
import { Type } from 'class-transformer';
import { CspHousingDayroomCreateOrConnectWithoutPodInput } from './csp-housing-dayroom-create-or-connect-without-pod.input';
import { CspHousingDayroomCreateManyPodInputEnvelope } from './csp-housing-dayroom-create-many-pod-input-envelope.input';
import { Prisma } from '@prisma/client';
import { CspHousingDayroomWhereUniqueInput } from './csp-housing-dayroom-where-unique.input';

@InputType()
export class CspHousingDayroomUncheckedCreateNestedManyWithoutPodInput {

    @Field(() => [CspHousingDayroomCreateWithoutPodInput], {nullable:true})
    @Type(() => CspHousingDayroomCreateWithoutPodInput)
    create?: Array<CspHousingDayroomCreateWithoutPodInput>;

    @Field(() => [CspHousingDayroomCreateOrConnectWithoutPodInput], {nullable:true})
    @Type(() => CspHousingDayroomCreateOrConnectWithoutPodInput)
    connectOrCreate?: Array<CspHousingDayroomCreateOrConnectWithoutPodInput>;

    @Field(() => CspHousingDayroomCreateManyPodInputEnvelope, {nullable:true})
    @Type(() => CspHousingDayroomCreateManyPodInputEnvelope)
    createMany?: CspHousingDayroomCreateManyPodInputEnvelope;

    @Field(() => [CspHousingDayroomWhereUniqueInput], {nullable:true})
    @Type(() => CspHousingDayroomWhereUniqueInput)
    connect?: Array<Prisma.AtLeast<CspHousingDayroomWhereUniqueInput, 'id' | 'podId_code'>>;
}
