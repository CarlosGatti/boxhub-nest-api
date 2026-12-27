import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspDeescalationRequestCreateWithoutEventsInput } from './csp-deescalation-request-create-without-events.input';
import { Type } from 'class-transformer';
import { CspDeescalationRequestCreateOrConnectWithoutEventsInput } from './csp-deescalation-request-create-or-connect-without-events.input';
import { CspDeescalationRequestUpsertWithoutEventsInput } from './csp-deescalation-request-upsert-without-events.input';
import { Prisma } from '@prisma/client';
import { CspDeescalationRequestWhereUniqueInput } from './csp-deescalation-request-where-unique.input';
import { CspDeescalationRequestUpdateToOneWithWhereWithoutEventsInput } from './csp-deescalation-request-update-to-one-with-where-without-events.input';

@InputType()
export class CspDeescalationRequestUpdateOneRequiredWithoutEventsNestedInput {

    @Field(() => CspDeescalationRequestCreateWithoutEventsInput, {nullable:true})
    @Type(() => CspDeescalationRequestCreateWithoutEventsInput)
    create?: CspDeescalationRequestCreateWithoutEventsInput;

    @Field(() => CspDeescalationRequestCreateOrConnectWithoutEventsInput, {nullable:true})
    @Type(() => CspDeescalationRequestCreateOrConnectWithoutEventsInput)
    connectOrCreate?: CspDeescalationRequestCreateOrConnectWithoutEventsInput;

    @Field(() => CspDeescalationRequestUpsertWithoutEventsInput, {nullable:true})
    @Type(() => CspDeescalationRequestUpsertWithoutEventsInput)
    upsert?: CspDeescalationRequestUpsertWithoutEventsInput;

    @Field(() => CspDeescalationRequestWhereUniqueInput, {nullable:true})
    @Type(() => CspDeescalationRequestWhereUniqueInput)
    connect?: Prisma.AtLeast<CspDeescalationRequestWhereUniqueInput, 'id' | 'facilityId_publicId'>;

    @Field(() => CspDeescalationRequestUpdateToOneWithWhereWithoutEventsInput, {nullable:true})
    @Type(() => CspDeescalationRequestUpdateToOneWithWhereWithoutEventsInput)
    update?: CspDeescalationRequestUpdateToOneWithWhereWithoutEventsInput;
}
