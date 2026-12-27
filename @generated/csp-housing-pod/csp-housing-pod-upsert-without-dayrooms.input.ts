import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspHousingPodUpdateWithoutDayroomsInput } from './csp-housing-pod-update-without-dayrooms.input';
import { Type } from 'class-transformer';
import { CspHousingPodCreateWithoutDayroomsInput } from './csp-housing-pod-create-without-dayrooms.input';
import { CspHousingPodWhereInput } from './csp-housing-pod-where.input';

@InputType()
export class CspHousingPodUpsertWithoutDayroomsInput {

    @Field(() => CspHousingPodUpdateWithoutDayroomsInput, {nullable:false})
    @Type(() => CspHousingPodUpdateWithoutDayroomsInput)
    update!: CspHousingPodUpdateWithoutDayroomsInput;

    @Field(() => CspHousingPodCreateWithoutDayroomsInput, {nullable:false})
    @Type(() => CspHousingPodCreateWithoutDayroomsInput)
    create!: CspHousingPodCreateWithoutDayroomsInput;

    @Field(() => CspHousingPodWhereInput, {nullable:true})
    @Type(() => CspHousingPodWhereInput)
    where?: CspHousingPodWhereInput;
}
