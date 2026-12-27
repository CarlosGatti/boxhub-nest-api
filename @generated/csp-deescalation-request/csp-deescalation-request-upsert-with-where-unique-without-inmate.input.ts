import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspDeescalationRequestWhereUniqueInput } from './csp-deescalation-request-where-unique.input';
import { Type } from 'class-transformer';
import { CspDeescalationRequestUpdateWithoutInmateInput } from './csp-deescalation-request-update-without-inmate.input';
import { CspDeescalationRequestCreateWithoutInmateInput } from './csp-deescalation-request-create-without-inmate.input';

@InputType()
export class CspDeescalationRequestUpsertWithWhereUniqueWithoutInmateInput {

    @Field(() => CspDeescalationRequestWhereUniqueInput, {nullable:false})
    @Type(() => CspDeescalationRequestWhereUniqueInput)
    where!: Prisma.AtLeast<CspDeescalationRequestWhereUniqueInput, 'id' | 'facilityId_publicId'>;

    @Field(() => CspDeescalationRequestUpdateWithoutInmateInput, {nullable:false})
    @Type(() => CspDeescalationRequestUpdateWithoutInmateInput)
    update!: CspDeescalationRequestUpdateWithoutInmateInput;

    @Field(() => CspDeescalationRequestCreateWithoutInmateInput, {nullable:false})
    @Type(() => CspDeescalationRequestCreateWithoutInmateInput)
    create!: CspDeescalationRequestCreateWithoutInmateInput;
}
