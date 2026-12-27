import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspDeescalationRequestWhereUniqueInput } from './csp-deescalation-request-where-unique.input';
import { Type } from 'class-transformer';
import { CspDeescalationRequestCreateWithoutFacilityInput } from './csp-deescalation-request-create-without-facility.input';

@InputType()
export class CspDeescalationRequestCreateOrConnectWithoutFacilityInput {

    @Field(() => CspDeescalationRequestWhereUniqueInput, {nullable:false})
    @Type(() => CspDeescalationRequestWhereUniqueInput)
    where!: Prisma.AtLeast<CspDeescalationRequestWhereUniqueInput, 'id' | 'facilityId_publicId'>;

    @Field(() => CspDeescalationRequestCreateWithoutFacilityInput, {nullable:false})
    @Type(() => CspDeescalationRequestCreateWithoutFacilityInput)
    create!: CspDeescalationRequestCreateWithoutFacilityInput;
}
