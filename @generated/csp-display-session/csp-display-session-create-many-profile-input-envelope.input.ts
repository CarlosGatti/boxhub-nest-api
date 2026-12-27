import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspDisplaySessionCreateManyProfileInput } from './csp-display-session-create-many-profile.input';
import { Type } from 'class-transformer';

@InputType()
export class CspDisplaySessionCreateManyProfileInputEnvelope {

    @Field(() => [CspDisplaySessionCreateManyProfileInput], {nullable:false})
    @Type(() => CspDisplaySessionCreateManyProfileInput)
    data!: Array<CspDisplaySessionCreateManyProfileInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
