import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspDeescalationRequestCreateWithoutEventsInput } from './csp-deescalation-request-create-without-events.input';
import { Type } from 'class-transformer';
import { CspDeescalationRequestCreateOrConnectWithoutEventsInput } from './csp-deescalation-request-create-or-connect-without-events.input';
import { Prisma } from '@prisma/client';
import { CspDeescalationRequestWhereUniqueInput } from './csp-deescalation-request-where-unique.input';

@InputType()
export class CspDeescalationRequestCreateNestedOneWithoutEventsInput {

    @Field(() => CspDeescalationRequestCreateWithoutEventsInput, {nullable:true})
    @Type(() => CspDeescalationRequestCreateWithoutEventsInput)
    create?: CspDeescalationRequestCreateWithoutEventsInput;

    @Field(() => CspDeescalationRequestCreateOrConnectWithoutEventsInput, {nullable:true})
    @Type(() => CspDeescalationRequestCreateOrConnectWithoutEventsInput)
    connectOrCreate?: CspDeescalationRequestCreateOrConnectWithoutEventsInput;

    @Field(() => CspDeescalationRequestWhereUniqueInput, {nullable:true})
    @Type(() => CspDeescalationRequestWhereUniqueInput)
    connect?: Prisma.AtLeast<CspDeescalationRequestWhereUniqueInput, 'id' | 'facilityId_publicId'>;
}
