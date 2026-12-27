import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspDeescalationRequestWhereUniqueInput } from './csp-deescalation-request-where-unique.input';
import { Type } from 'class-transformer';
import { CspDeescalationRequestCreateWithoutEventsInput } from './csp-deescalation-request-create-without-events.input';

@InputType()
export class CspDeescalationRequestCreateOrConnectWithoutEventsInput {

    @Field(() => CspDeescalationRequestWhereUniqueInput, {nullable:false})
    @Type(() => CspDeescalationRequestWhereUniqueInput)
    where!: Prisma.AtLeast<CspDeescalationRequestWhereUniqueInput, 'id' | 'facilityId_publicId'>;

    @Field(() => CspDeescalationRequestCreateWithoutEventsInput, {nullable:false})
    @Type(() => CspDeescalationRequestCreateWithoutEventsInput)
    create!: CspDeescalationRequestCreateWithoutEventsInput;
}
