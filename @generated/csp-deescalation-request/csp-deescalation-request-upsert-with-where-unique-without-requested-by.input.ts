import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspDeescalationRequestWhereUniqueInput } from './csp-deescalation-request-where-unique.input';
import { Type } from 'class-transformer';
import { CspDeescalationRequestUpdateWithoutRequestedByInput } from './csp-deescalation-request-update-without-requested-by.input';
import { CspDeescalationRequestCreateWithoutRequestedByInput } from './csp-deescalation-request-create-without-requested-by.input';

@InputType()
export class CspDeescalationRequestUpsertWithWhereUniqueWithoutRequestedByInput {

    @Field(() => CspDeescalationRequestWhereUniqueInput, {nullable:false})
    @Type(() => CspDeescalationRequestWhereUniqueInput)
    where!: Prisma.AtLeast<CspDeescalationRequestWhereUniqueInput, 'id' | 'facilityId_publicId'>;

    @Field(() => CspDeescalationRequestUpdateWithoutRequestedByInput, {nullable:false})
    @Type(() => CspDeescalationRequestUpdateWithoutRequestedByInput)
    update!: CspDeescalationRequestUpdateWithoutRequestedByInput;

    @Field(() => CspDeescalationRequestCreateWithoutRequestedByInput, {nullable:false})
    @Type(() => CspDeescalationRequestCreateWithoutRequestedByInput)
    create!: CspDeescalationRequestCreateWithoutRequestedByInput;
}
