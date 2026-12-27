import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspDeescalationRequestUpdateInput } from './csp-deescalation-request-update.input';
import { Type } from 'class-transformer';
import { Prisma } from '@prisma/client';
import { CspDeescalationRequestWhereUniqueInput } from './csp-deescalation-request-where-unique.input';

@ArgsType()
export class UpdateOneCspDeescalationRequestArgs {

    @Field(() => CspDeescalationRequestUpdateInput, {nullable:false})
    @Type(() => CspDeescalationRequestUpdateInput)
    data!: CspDeescalationRequestUpdateInput;

    @Field(() => CspDeescalationRequestWhereUniqueInput, {nullable:false})
    @Type(() => CspDeescalationRequestWhereUniqueInput)
    where!: Prisma.AtLeast<CspDeescalationRequestWhereUniqueInput, 'id' | 'facilityId_publicId'>;
}
